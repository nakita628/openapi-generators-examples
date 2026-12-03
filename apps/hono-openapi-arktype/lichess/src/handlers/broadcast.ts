import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundSchema,
  OkSchema,
  ErrorSchema,
  BroadcastTourInfoSchema,
  BroadcastWithRoundsSchema,
  BroadcastTiebreakExtendedCodeSchema,
  BroadcastPlayerEntrySchema,
  BroadcastPlayerEntryWithFideAndGamesSchema,
  BroadcastTeamLeaderboardEntrySchema,
  BroadcastRoundFormNameSchema,
  BroadcastRoundNewSchema,
  BroadcastRoundSchema,
} from '../components'

export const broadcastHandler = new Hono()
  .post(
    '/broadcast/new',
    describeRoute({
      operationId: 'broadcastTourCreate',
      summary: 'Create a broadcast tournament',
      description:
        'Create a new broadcast tournament to relay external games.\nThis endpoint accepts the same form data as the [web form](https://lichess.org/broadcast/new).\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '200': {
          description: 'The broadcast tournament was successfully created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(BroadcastWithRoundsSchema),
              examples: {
                default: {
                  $ref: '#/components/examples/broadcasts-createBroadcastTournament.json',
                },
              },
            },
          },
        },
        '400': {
          description: 'The creation of the broadcast tournament failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n'),
        'info?': BroadcastTourInfoSchema,
        'markdown?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'),
          )
          .describe('Optional long description of the broadcast. Markdown is supported.\n'),
        'showScores?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Show players scores based on game results\n'),
        'showRatingDiffs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("Show player's rating diffs\n"),
        'teamTable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n'),
        'visibility?': type("'public' | 'unlisted' | 'private'").describe(
          'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
        ),
        'players?': type('string').describe(
          'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
        ),
        'teams?': type('string').describe(
          'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
        ),
        'tier?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('3 | 4 | 5')
          .describe(
            'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
          ),
        'tiebreaks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(BroadcastTiebreakExtendedCodeSchema).array()).and(type('unknown[] <= 5')),
        ),
        'grouping?': type({
          'info?': type({
            'name?': type('string').describe('Name of the group'),
            'tours?': type('string').describe(
              'A linebreak separated list of tournament IDs to group together.\n',
            ),
          }),
          'scoreGroups?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').describe(
                    'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                  ),
                ).array(),
              ).and(type('unknown[] <= 10')),
            )
            .describe(
              "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
            ),
        }).describe('Group this broadcast along with others\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcast/:broadcastTournamentId/players',
    describeRoute({
      operationId: 'broadcastPlayersGet',
      summary: 'Get players of a broadcast',
      description: 'Get the list of players of a broadcast tournament, if available.\n',
      tags: ['Broadcasts'],
      security: [],
      responses: {
        '200': {
          description: 'The broadcast players',
          content: {
            'application/json': {
              schema: resolver(type(BroadcastPlayerEntrySchema).array()),
              examples: {
                default: {
                  $ref: '#/components/examples/broadcasts-getPlayersOfBroadcastTournament.json',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcast/:broadcastTournamentId/players/:playerId',
    describeRoute({
      operationId: 'broadcastPlayerGet',
      summary: 'Get a player of a broadcast',
      description:
        'Get the details of a specific player and their games from a broadcast tournament.\n',
      tags: ['Broadcasts'],
      security: [],
      responses: {
        '200': {
          description: 'The broadcast player',
          content: {
            'application/json': {
              schema: resolver(BroadcastPlayerEntryWithFideAndGamesSchema),
              examples: { default: { $ref: '#/components/examples/broadcasts-getPlayer.json' } },
            },
          },
        },
        '404': {
          description: 'The player was not found',
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        playerId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcast/:broadcastTournamentId/teams/standings',
    describeRoute({
      operationId: 'broadcastTeamLeaderboardGet',
      summary: 'Get the team leaderboard of a broadcast',
      description: 'Get the team leaderboard of a broadcast tournament, if available.\n',
      tags: ['Broadcasts'],
      security: [],
      responses: {
        '200': {
          description: 'The team leaderboard',
          content: {
            'application/json': {
              schema: resolver(type(BroadcastTeamLeaderboardEntrySchema).array()),
              examples: {
                default: {
                  $ref: '#/components/examples/broadcasts-getTeamLeaderboardOfBroadcastTournament.json',
                },
              },
            },
          },
        },
        '404': { description: 'Broadcast tournament not found' },
      },
    }),
    validator(
      'param',
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcast/:broadcastTournamentId/edit',
    describeRoute({
      operationId: 'broadcastTourUpdate',
      summary: 'Update your broadcast tournament',
      description:
        'Update information about a broadcast tournament that you created.\nThis endpoint accepts the same form data as the web form.\nAll fields must be populated with data. Missing fields will override the broadcast with empty data.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '200': {
          description: 'The broadcast tournament was successfully edited.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: {
                default: {
                  $ref: '#/components/examples/broadcasts-updateBroadcastTournament.json',
                },
              },
            },
          },
        },
        '400': {
          description: 'The broadcast tournament update failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    validator(
      'form',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n'),
        'info?': BroadcastTourInfoSchema,
        'markdown?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'),
          )
          .describe('Optional long description of the broadcast. Markdown is supported.\n'),
        'showScores?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Show players scores based on game results\n'),
        'showRatingDiffs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("Show player's rating diffs\n"),
        'teamTable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n'),
        'visibility?': type("'public' | 'unlisted' | 'private'").describe(
          'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
        ),
        'players?': type('string').describe(
          'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
        ),
        'teams?': type('string').describe(
          'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
        ),
        'tier?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('3 | 4 | 5')
          .describe(
            'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
          ),
        'tiebreaks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(BroadcastTiebreakExtendedCodeSchema).array()).and(type('unknown[] <= 5')),
        ),
        'grouping?': type({
          'info?': type({
            'name?': type('string').describe('Name of the group'),
            'tours?': type('string').describe(
              'A linebreak separated list of tournament IDs to group together.\n',
            ),
          }),
          'scoreGroups?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').describe(
                    'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                  ),
                ).array(),
              ).and(type('unknown[] <= 10')),
            )
            .describe(
              "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
            ),
        }).describe('Group this broadcast along with others\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcast/:broadcastTournamentId/new',
    describeRoute({
      operationId: 'broadcastRoundCreate',
      summary: 'Create a broadcast round',
      description:
        'Create a new broadcast round to relay external games.\nThis endpoint accepts the same form data as the web form.\n\nChoose one between `syncUrl`, `syncUrls`, `syncIds` and `syncUsers`, if it is missing, the broadcast needs to be fed by [pushing PGN to it](#tag/broadcasts/POST/api/broadcast/round/{broadcastRoundId}/push)\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '200': {
          description: 'The broadcast round was successfully created.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(BroadcastRoundNewSchema),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-createBroadcastRound.json' },
              },
            },
          },
        },
        '400': {
          description: 'The creation of the broadcast failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    validator(
      'form',
      type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type({ name: BroadcastRoundFormNameSchema }),
            type({
              name: BroadcastRoundFormNameSchema,
              syncUrl: type('string.url').describe(
                'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
              ),
              'onlyRound?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 999')
                .describe(
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              'slices?': type('string').describe(
                'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              ),
            }),
            type({
              name: BroadcastRoundFormNameSchema,
              syncUrls: type('string').describe(
                'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
              ),
              'onlyRound?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 999')
                .describe(
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              'slices?': type('string').describe(
                'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              ),
            }),
            type({
              name: BroadcastRoundFormNameSchema,
              syncIds: type('string').describe(
                'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
              ),
            }),
            type({
              name: BroadcastRoundFormNameSchema,
              syncUsers: type('string').describe(
                'Up to 100 Lichess usernames, separated by spaces\n',
              ),
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ).and(
        type({
          'syncSource?': type("'push' | 'url' | 'urls' | 'ids' | 'users'").describe(
            'Where the games come from.\n',
          ),
          'startsAt?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1356998400070n || ctx.mustBe('at least 1356998400070'))
            .describe(
              'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
            ),
          'startsAfterPrevious?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'The start date is unknown, and the round will start automatically when the previous round completes.\n',
            ),
          'delay?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 3600')
            .describe(
              "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
            ),
          'status?': type("'new' | 'started' | 'finished'").describe(
            'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
          ),
          'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe("Whether the round is used when calculating players' rating changes."),
          'customScoring?': type({
            white: type({
              win: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 10'),
              draw: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 10'),
            }),
            black: type({
              win: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 10'),
              draw: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 10'),
            }),
          }).describe('Scoring overrides for wins or draws.'),
          'teamCustomScoring?': type({
            win: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 10'),
            draw: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 10'),
          }).describe('Scoring overrides for a team match win or draw.\n'),
          'period?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 2 & number.integer <= 60')
            .describe('(Only for Admins) Waiting time for each poll.\n'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcast/round/:broadcastRoundId/edit',
    describeRoute({
      operationId: 'broadcastRoundUpdate',
      summary: 'Update a broadcast round',
      description:
        'Update information about a broadcast round.\nThis endpoint accepts the same form data as the web form.\nAll fields must be populated with data. Missing fields will override the broadcast with empty data.\nFor instance, if you omit `startDate`, then any pre-existing start date will be removed.\n',
      tags: ['Broadcasts'],
      security: [{ OAuth2: ['study:write'] }],
      responses: {
        '200': {
          description: 'The broadcast round was successfully edited.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(BroadcastRoundSchema),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-updateBroadcastRound.json' },
              },
            },
          },
        },
        '400': {
          description: 'The broadcast round update failed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    ),
    validator(
      'query',
      type({
        'patch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'form',
      type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type({ name: BroadcastRoundFormNameSchema }),
            type({
              name: BroadcastRoundFormNameSchema,
              syncUrl: type('string.url').describe(
                'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
              ),
              'onlyRound?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 999')
                .describe(
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              'slices?': type('string').describe(
                'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              ),
            }),
            type({
              name: BroadcastRoundFormNameSchema,
              syncUrls: type('string').describe(
                'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
              ),
              'onlyRound?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 999')
                .describe(
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              'slices?': type('string').describe(
                'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              ),
            }),
            type({
              name: BroadcastRoundFormNameSchema,
              syncIds: type('string').describe(
                'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
              ),
            }),
            type({
              name: BroadcastRoundFormNameSchema,
              syncUsers: type('string').describe(
                'Up to 100 Lichess usernames, separated by spaces\n',
              ),
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ).and(
        type({
          'syncSource?': type("'push' | 'url' | 'urls' | 'ids' | 'users'").describe(
            'Where the games come from.\n',
          ),
          'startsAt?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1356998400070n || ctx.mustBe('at least 1356998400070'))
            .describe(
              'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
            ),
          'startsAfterPrevious?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'The start date is unknown, and the round will start automatically when the previous round completes.\n',
            ),
          'delay?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 3600')
            .describe(
              "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
            ),
          'status?': type("'new' | 'started' | 'finished'").describe(
            'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
          ),
          'rated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe("Whether the round is used when calculating players' rating changes."),
          'customScoring?': type({
            white: type({
              win: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 10'),
              draw: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 10'),
            }),
            black: type({
              win: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 10'),
              draw: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 10'),
            }),
          }).describe('Scoring overrides for wins or draws.'),
          'teamCustomScoring?': type({
            win: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 10'),
            draw: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0 & number <= 10'),
          }).describe('Scoring overrides for a team match win or draw.\n'),
          'period?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 2 & number.integer <= 60')
            .describe('(Only for Admins) Waiting time for each poll.\n'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

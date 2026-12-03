import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(80)),
          v.description('Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n'),
        ),
        info: v.optional(BroadcastTourInfoSchema),
        markdown: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(20000)),
            v.description('Optional long description of the broadcast. Markdown is supported.\n'),
          ),
        ),
        showScores: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Show players scores based on game results\n'),
        ),
        showRatingDiffs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description("Show player's rating diffs\n"),
        ),
        teamTable: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n'),
        ),
        visibility: v.pipe(
          v.optional(v.picklist(['public', 'unlisted', 'private']), 'public'),
          v.description(
            'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
          ),
        ),
        players: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
            ),
          ),
        ),
        teams: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
            ),
          ),
        ),
        tier: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(3), v.literal(4), v.literal(5)]),
            ),
            v.description(
              'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
            ),
          ),
        ),
        tiebreaks: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BroadcastTiebreakExtendedCodeSchema),
            v.maxLength(5),
          ),
        ),
        grouping: v.optional(
          v.pipe(
            v.partial(
              v.object({
                info: v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('Name of the group'),
                      v.metadata({ examples: ['Chess Olympiad | Open'] }),
                    ),
                    tours: v.pipe(
                      v.string(),
                      v.description(
                        'A linebreak separated list of tournament IDs to group together.\n',
                      ),
                      v.metadata({ examples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'] }),
                    ),
                  }),
                ),
                scoreGroups: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                        ),
                        v.metadata({ examples: ['wYigbpXq,M5YHvpOX'] }),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description(
                    "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
                  ),
                ),
              }),
            ),
            v.description('Group this broadcast along with others\n'),
          ),
        ),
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
              schema: resolver(v.array(BroadcastPlayerEntrySchema)),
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
    validator('param', v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) })),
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
      v.object({
        broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)),
        playerId: v.string(),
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
              schema: resolver(v.array(BroadcastTeamLeaderboardEntrySchema)),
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
    validator('param', v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) })),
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
    validator('param', v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) })),
    validator(
      'form',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(80)),
          v.description('Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n'),
        ),
        info: v.optional(BroadcastTourInfoSchema),
        markdown: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(20000)),
            v.description('Optional long description of the broadcast. Markdown is supported.\n'),
          ),
        ),
        showScores: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Show players scores based on game results\n'),
        ),
        showRatingDiffs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description("Show player's rating diffs\n"),
        ),
        teamTable: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n'),
        ),
        visibility: v.pipe(
          v.optional(v.picklist(['public', 'unlisted', 'private']), 'public'),
          v.description(
            'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
          ),
        ),
        players: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
            ),
          ),
        ),
        teams: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
            ),
          ),
        ),
        tier: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(3), v.literal(4), v.literal(5)]),
            ),
            v.description(
              'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
            ),
          ),
        ),
        tiebreaks: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BroadcastTiebreakExtendedCodeSchema),
            v.maxLength(5),
          ),
        ),
        grouping: v.optional(
          v.pipe(
            v.partial(
              v.object({
                info: v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('Name of the group'),
                      v.metadata({ examples: ['Chess Olympiad | Open'] }),
                    ),
                    tours: v.pipe(
                      v.string(),
                      v.description(
                        'A linebreak separated list of tournament IDs to group together.\n',
                      ),
                      v.metadata({ examples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'] }),
                    ),
                  }),
                ),
                scoreGroups: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                        ),
                        v.metadata({ examples: ['wYigbpXq,M5YHvpOX'] }),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description(
                    "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
                  ),
                ),
              }),
            ),
            v.description('Group this broadcast along with others\n'),
          ),
        ),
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
    validator('param', v.object({ broadcastTournamentId: v.pipe(v.string(), v.codePoints(8)) })),
    validator(
      'form',
      v.intersect([
        v.union([
          v.object({ name: BroadcastRoundFormNameSchema }),
          v.object({
            name: BroadcastRoundFormNameSchema,
            syncUrl: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
              ),
            ),
            onlyRound: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(999),
                ),
                v.description(
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              ),
            ),
            slices: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              ),
            ),
          }),
          v.object({
            name: BroadcastRoundFormNameSchema,
            syncUrls: v.pipe(
              v.string(),
              v.description(
                'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
              ),
            ),
            onlyRound: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(999),
                ),
                v.description(
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              ),
            ),
            slices: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              ),
            ),
          }),
          v.object({
            name: BroadcastRoundFormNameSchema,
            syncIds: v.pipe(
              v.string(),
              v.description(
                'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
              ),
            ),
          }),
          v.object({
            name: BroadcastRoundFormNameSchema,
            syncUsers: v.pipe(
              v.string(),
              v.description('Up to 100 Lichess usernames, separated by spaces\n'),
            ),
          }),
        ]),
        v.object({
          syncSource: v.pipe(
            v.optional(v.picklist(['push', 'url', 'urls', 'ids', 'users']), 'push'),
            v.description('Where the games come from.\n'),
          ),
          startsAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1356998400070n),
              ),
              v.description(
                'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
              ),
            ),
          ),
          startsAfterPrevious: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'The start date is unknown, and the round will start automatically when the previous round completes.\n',
            ),
          ),
          delay: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 3600 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(3600),
              ),
              v.description(
                "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
              ),
            ),
          ),
          status: v.pipe(
            v.optional(v.picklist(['new', 'started', 'finished']), 'new'),
            v.description(
              'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
            ),
          ),
          rated: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description("Whether the round is used when calculating players' rating changes."),
          ),
          customScoring: v.optional(
            v.pipe(
              v.object({
                white: v.object({
                  win: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                    v.maxValue(10),
                  ),
                  draw: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                    v.maxValue(10),
                  ),
                }),
                black: v.object({
                  win: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                    v.maxValue(10),
                  ),
                  draw: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                    v.maxValue(10),
                  ),
                }),
              }),
              v.description('Scoring overrides for wins or draws.'),
            ),
          ),
          teamCustomScoring: v.optional(
            v.pipe(
              v.object({
                win: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(10),
                ),
                draw: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(10),
                ),
              }),
              v.description('Scoring overrides for a team match win or draw.\n'),
            ),
          ),
          period: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 2, maximum: 60 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(2),
                v.maxValue(60),
              ),
              v.description('(Only for Admins) Waiting time for each poll.\n'),
            ),
          ),
        }),
      ]),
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
    validator('param', v.object({ broadcastRoundId: v.pipe(v.string(), v.codePoints(8)) })),
    validator(
      'query',
      v.partial(
        v.object({
          patch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.intersect([
        v.union([
          v.object({ name: BroadcastRoundFormNameSchema }),
          v.object({
            name: BroadcastRoundFormNameSchema,
            syncUrl: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
              ),
            ),
            onlyRound: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(999),
                ),
                v.description(
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              ),
            ),
            slices: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              ),
            ),
          }),
          v.object({
            name: BroadcastRoundFormNameSchema,
            syncUrls: v.pipe(
              v.string(),
              v.description(
                'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
              ),
            ),
            onlyRound: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(999),
                ),
                v.description(
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              ),
            ),
            slices: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                ),
              ),
            ),
          }),
          v.object({
            name: BroadcastRoundFormNameSchema,
            syncIds: v.pipe(
              v.string(),
              v.description(
                'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
              ),
            ),
          }),
          v.object({
            name: BroadcastRoundFormNameSchema,
            syncUsers: v.pipe(
              v.string(),
              v.description('Up to 100 Lichess usernames, separated by spaces\n'),
            ),
          }),
        ]),
        v.object({
          syncSource: v.pipe(
            v.optional(v.picklist(['push', 'url', 'urls', 'ids', 'users']), 'push'),
            v.description('Where the games come from.\n'),
          ),
          startsAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1356998400070n),
              ),
              v.description(
                'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
              ),
            ),
          ),
          startsAfterPrevious: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'The start date is unknown, and the round will start automatically when the previous round completes.\n',
            ),
          ),
          delay: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 3600 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(3600),
              ),
              v.description(
                "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
              ),
            ),
          ),
          status: v.pipe(
            v.optional(v.picklist(['new', 'started', 'finished']), 'new'),
            v.description(
              'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
            ),
          ),
          rated: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description("Whether the round is used when calculating players' rating changes."),
          ),
          customScoring: v.optional(
            v.pipe(
              v.object({
                white: v.object({
                  win: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                    v.maxValue(10),
                  ),
                  draw: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                    v.maxValue(10),
                  ),
                }),
                black: v.object({
                  win: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                    v.maxValue(10),
                  ),
                  draw: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                    v.maxValue(10),
                  ),
                }),
              }),
              v.description('Scoring overrides for wins or draws.'),
            ),
          ),
          teamCustomScoring: v.optional(
            v.pipe(
              v.object({
                win: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(10),
                ),
                draw: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0, maximum: 10 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                  v.maxValue(10),
                ),
              }),
              v.description('Scoring overrides for a team match win or draw.\n'),
            ),
          ),
          period: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 2, maximum: 60 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(2),
                v.maxValue(60),
              ),
              v.description('(Only for Admins) Waiting time for each poll.\n'),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )

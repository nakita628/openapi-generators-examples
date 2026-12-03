import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(BroadcastWithRoundsSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 80, {
              expected: 'a string of at most 80 characters',
            }),
          ).annotate({
            description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
          }),
          info: Schema.optionalKey(BroadcastTourInfoSchema),
          markdown: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20000, {
                expected: 'a string of at most 20000 characters',
              }),
            ).annotate({
              description: 'Optional long description of the broadcast. Markdown is supported.\n',
            }),
          ),
          showScores: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Show players scores based on game results\n' }),
          showRatingDiffs: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: "Show player's rating diffs\n" }),
          teamTable: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
            }),
          visibility: Schema.Literals(['public', 'unlisted', 'private'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('public')))
            .annotate({
              description:
                'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
            }),
          players: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
            }),
          ),
          teams: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
            }),
          ),
          tier: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5])))
              .annotate({
                description:
                  'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
              }),
          ),
          tiebreaks: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(BroadcastTiebreakExtendedCodeSchema).check(Schema.isMaxLength(5)),
              ),
            ),
          ),
          grouping: Schema.optionalKey(
            Schema.Struct({
              info: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Name of the group',
                      jsonSchemaExamples: ['Chess Olympiad | Open'],
                    }),
                  ),
                  tours: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'A linebreak separated list of tournament IDs to group together.\n',
                      jsonSchemaExamples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
                    }),
                  ),
                }),
              ),
              scoreGroups: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                        jsonSchemaExamples: ['wYigbpXq,M5YHvpOX'],
                      }),
                    ).check(Schema.isMaxLength(10)),
                  ),
                ).annotate({
                  description:
                    "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
                }),
              ),
            }).annotate({ description: 'Group this broadcast along with others\n' }),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BroadcastPlayerEntrySchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(BroadcastPlayerEntryWithFideAndGamesSchema),
              ),
              examples: { default: { $ref: '#/components/examples/broadcasts-getPlayer.json' } },
            },
          },
        },
        '404': {
          description: 'The player was not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          playerId: Schema.String,
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(BroadcastTeamLeaderboardEntrySchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(OkSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 80, {
              expected: 'a string of at most 80 characters',
            }),
          ).annotate({
            description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
          }),
          info: Schema.optionalKey(BroadcastTourInfoSchema),
          markdown: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20000, {
                expected: 'a string of at most 20000 characters',
              }),
            ).annotate({
              description: 'Optional long description of the broadcast. Markdown is supported.\n',
            }),
          ),
          showScores: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Show players scores based on game results\n' }),
          showRatingDiffs: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: "Show player's rating diffs\n" }),
          teamTable: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
            }),
          visibility: Schema.Literals(['public', 'unlisted', 'private'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('public')))
            .annotate({
              description:
                'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
            }),
          players: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
            }),
          ),
          teams: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
            }),
          ),
          tier: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5])))
              .annotate({
                description:
                  'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
              }),
          ),
          tiebreaks: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(BroadcastTiebreakExtendedCodeSchema).check(Schema.isMaxLength(5)),
              ),
            ),
          ),
          grouping: Schema.optionalKey(
            Schema.Struct({
              info: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Name of the group',
                      jsonSchemaExamples: ['Chess Olympiad | Open'],
                    }),
                  ),
                  tours: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'A linebreak separated list of tournament IDs to group together.\n',
                      jsonSchemaExamples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
                    }),
                  ),
                }),
              ),
              scoreGroups: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                        jsonSchemaExamples: ['wYigbpXq,M5YHvpOX'],
                      }),
                    ).check(Schema.isMaxLength(10)),
                  ),
                ).annotate({
                  description:
                    "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
                }),
              ),
            }).annotate({ description: 'Group this broadcast along with others\n' }),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(BroadcastRoundNewSchema)),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-createBroadcastRound.json' },
              },
            },
          },
        },
        '400': {
          description: 'The creation of the broadcast failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastTournamentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ name: BroadcastRoundFormNameSchema }),
          Schema.Struct({
            name: BroadcastRoundFormNameSchema,
            syncUrl: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({
              description:
                'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
            }),
            onlyRound: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(999),
                )
                .annotate({
                  description:
                    'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                }),
            ),
            slices: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              }),
            ),
          }),
          Schema.Struct({
            name: BroadcastRoundFormNameSchema,
            syncUrls: Schema.String.annotate({
              description:
                'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
            }),
            onlyRound: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(999),
                )
                .annotate({
                  description:
                    'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                }),
            ),
            slices: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              }),
            ),
          }),
          Schema.Struct({
            name: BroadcastRoundFormNameSchema,
            syncIds: Schema.String.annotate({
              description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
            }),
          }),
          Schema.Struct({
            name: BroadcastRoundFormNameSchema,
            syncUsers: Schema.String.annotate({
              description: 'Up to 100 Lichess usernames, separated by spaces\n',
            }),
          }),
        ]).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                syncSource: Schema.Literals(['push', 'url', 'urls', 'ids', 'users'])
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed('push')))
                  .annotate({ description: 'Where the games come from.\n' }),
                startsAt: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1356998400070n),
                  ).annotate({
                    description:
                      'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
                  }),
                ),
                startsAfterPrevious: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({
                    description:
                      'The start date is unknown, and the round will start automatically when the previous round completes.\n',
                  }),
                delay: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(3600),
                    )
                    .annotate({
                      description:
                        "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
                    }),
                ),
                status: Schema.Literals(['new', 'started', 'finished'])
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed('new')))
                  .annotate({
                    description:
                      'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
                  }),
                rated: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                  .annotate({
                    description:
                      "Whether the round is used when calculating players' rating changes.",
                  }),
                customScoring: Schema.optionalKey(
                  Schema.Struct({
                    white: Schema.Struct({
                      win: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                      draw: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                    }),
                    black: Schema.Struct({
                      win: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                      draw: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                    }),
                  }).annotate({ description: 'Scoring overrides for wins or draws.' }),
                ),
                teamCustomScoring: Schema.optionalKey(
                  Schema.Struct({
                    win: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                    draw: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                  }).annotate({ description: 'Scoring overrides for a team match win or draw.\n' }),
                ),
                period: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(2),
                      Schema.isLessThanOrEqualTo(60),
                    )
                    .annotate({ description: '(Only for Admins) Waiting time for each poll.\n' }),
                ),
              }),
            )(input),
          ),
        ),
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
              schema: resolver(Schema.toStandardSchemaV1(BroadcastRoundSchema)),
              examples: {
                default: { $ref: '#/components/examples/broadcasts-updateBroadcastRound.json' },
              },
            },
          },
        },
        '400': {
          description: 'The broadcast round update failed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcastRoundId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ name: BroadcastRoundFormNameSchema }),
          Schema.Struct({
            name: BroadcastRoundFormNameSchema,
            syncUrl: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({
              description:
                'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
            }),
            onlyRound: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(999),
                )
                .annotate({
                  description:
                    'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                }),
            ),
            slices: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              }),
            ),
          }),
          Schema.Struct({
            name: BroadcastRoundFormNameSchema,
            syncUrls: Schema.String.annotate({
              description:
                'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
            }),
            onlyRound: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(999),
                )
                .annotate({
                  description:
                    'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
                }),
            ),
            slices: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              }),
            ),
          }),
          Schema.Struct({
            name: BroadcastRoundFormNameSchema,
            syncIds: Schema.String.annotate({
              description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
            }),
          }),
          Schema.Struct({
            name: BroadcastRoundFormNameSchema,
            syncUsers: Schema.String.annotate({
              description: 'Up to 100 Lichess usernames, separated by spaces\n',
            }),
          }),
        ]).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({
                syncSource: Schema.Literals(['push', 'url', 'urls', 'ids', 'users'])
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed('push')))
                  .annotate({ description: 'Where the games come from.\n' }),
                startsAt: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1356998400070n),
                  ).annotate({
                    description:
                      'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
                  }),
                ),
                startsAfterPrevious: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                  .annotate({
                    description:
                      'The start date is unknown, and the round will start automatically when the previous round completes.\n',
                  }),
                delay: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(3600),
                    )
                    .annotate({
                      description:
                        "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
                    }),
                ),
                status: Schema.Literals(['new', 'started', 'finished'])
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed('new')))
                  .annotate({
                    description:
                      'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
                  }),
                rated: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                  .annotate({
                    description:
                      "Whether the round is used when calculating players' rating changes.",
                  }),
                customScoring: Schema.optionalKey(
                  Schema.Struct({
                    white: Schema.Struct({
                      win: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                      draw: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                    }),
                    black: Schema.Struct({
                      win: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                      draw: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                    }),
                  }).annotate({ description: 'Scoring overrides for wins or draws.' }),
                ),
                teamCustomScoring: Schema.optionalKey(
                  Schema.Struct({
                    win: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                    draw: Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                  }).annotate({ description: 'Scoring overrides for a team match win or draw.\n' }),
                ),
                period: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(2),
                      Schema.isLessThanOrEqualTo(60),
                    )
                    .annotate({ description: '(Only for Admins) Waiting time for each poll.\n' }),
                ),
              }),
            )(input),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BroadcastTourInfoSchema,
  BroadcastTiebreakExtendedCodeSchema,
  BroadcastRoundFormNameSchema,
} from '../components'

export const broadcastHandler = new Hono()
  .post(
    '/broadcast/new',
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({
          minLength: 3,
          maxLength: 80,
          description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
        }),
        info: Type.Optional(BroadcastTourInfoSchema),
        markdown: Type.Optional(
          Type.String({
            maxLength: 20000,
            description: 'Optional long description of the broadcast. Markdown is supported.\n',
          }),
        ),
        showScores: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        showRatingDiffs: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamTable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        visibility: Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('unlisted'), Type.Literal('private')], {
            description:
              'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
            default: 'public',
          }),
        ),
        players: Type.Optional(
          Type.String({
            description:
              'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
          }),
        ),
        teams: Type.Optional(
          Type.String({
            description:
              'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
          }),
        ),
        tier: Type.Optional(
          Type.Union([Type.Literal(3), Type.Literal(4), Type.Literal(5)], {
            description:
              'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
          }),
        ),
        tiebreaks: Type.Optional(Type.Array(BroadcastTiebreakExtendedCodeSchema, { maxItems: 5 })),
        grouping: Type.Optional(
          Type.Object(
            {
              info: Type.Optional(
                Type.Object({
                  name: Type.Optional(
                    Type.String({
                      description: 'Name of the group',
                      examples: ['Chess Olympiad | Open'],
                    }),
                  ),
                  tours: Type.Optional(
                    Type.String({
                      description:
                        'A linebreak separated list of tournament IDs to group together.\n',
                      examples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
                    }),
                  ),
                }),
              ),
              scoreGroups: Type.Optional(
                Type.Array(
                  Type.String({
                    description:
                      'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                    examples: ['wYigbpXq,M5YHvpOX'],
                  }),
                  {
                    maxItems: 10,
                    description:
                      "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
                  },
                ),
              ),
            },
            { description: 'Group this broadcast along with others\n' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcast/:broadcastTournamentId/players',
    tbValidator(
      'param',
      Type.Object({ broadcastTournamentId: Type.String({ minLength: 8, maxLength: 8 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcast/:broadcastTournamentId/players/:playerId',
    tbValidator(
      'param',
      Type.Object({
        broadcastTournamentId: Type.String({ minLength: 8, maxLength: 8 }),
        playerId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcast/:broadcastTournamentId/teams/standings',
    tbValidator(
      'param',
      Type.Object({ broadcastTournamentId: Type.String({ minLength: 8, maxLength: 8 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcast/:broadcastTournamentId/edit',
    tbValidator(
      'param',
      Type.Object({ broadcastTournamentId: Type.String({ minLength: 8, maxLength: 8 }) }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({
          minLength: 3,
          maxLength: 80,
          description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
        }),
        info: Type.Optional(BroadcastTourInfoSchema),
        markdown: Type.Optional(
          Type.String({
            maxLength: 20000,
            description: 'Optional long description of the broadcast. Markdown is supported.\n',
          }),
        ),
        showScores: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        showRatingDiffs: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamTable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        visibility: Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('unlisted'), Type.Literal('private')], {
            description:
              'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
            default: 'public',
          }),
        ),
        players: Type.Optional(
          Type.String({
            description:
              'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
          }),
        ),
        teams: Type.Optional(
          Type.String({
            description:
              'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
          }),
        ),
        tier: Type.Optional(
          Type.Union([Type.Literal(3), Type.Literal(4), Type.Literal(5)], {
            description:
              'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
          }),
        ),
        tiebreaks: Type.Optional(Type.Array(BroadcastTiebreakExtendedCodeSchema, { maxItems: 5 })),
        grouping: Type.Optional(
          Type.Object(
            {
              info: Type.Optional(
                Type.Object({
                  name: Type.Optional(
                    Type.String({
                      description: 'Name of the group',
                      examples: ['Chess Olympiad | Open'],
                    }),
                  ),
                  tours: Type.Optional(
                    Type.String({
                      description:
                        'A linebreak separated list of tournament IDs to group together.\n',
                      examples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
                    }),
                  ),
                }),
              ),
              scoreGroups: Type.Optional(
                Type.Array(
                  Type.String({
                    description:
                      'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                    examples: ['wYigbpXq,M5YHvpOX'],
                  }),
                  {
                    maxItems: 10,
                    description:
                      "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
                  },
                ),
              ),
            },
            { description: 'Group this broadcast along with others\n' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcast/:broadcastTournamentId/new',
    tbValidator(
      'param',
      Type.Object({ broadcastTournamentId: Type.String({ minLength: 8, maxLength: 8 }) }),
    ),
    tbValidator(
      'form',
      Type.Intersect([
        Type.Union([
          Type.Object({ name: BroadcastRoundFormNameSchema }),
          Type.Object({
            name: BroadcastRoundFormNameSchema,
            syncUrl: Type.String({
              format: 'uri',
              description:
                'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
            }),
            onlyRound: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 999,
                  () => 'must be <= 999',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            slices: Type.Optional(
              Type.String({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              }),
            ),
          }),
          Type.Object({
            name: BroadcastRoundFormNameSchema,
            syncUrls: Type.String({
              description:
                'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
            }),
            onlyRound: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 999,
                  () => 'must be <= 999',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            slices: Type.Optional(
              Type.String({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              }),
            ),
          }),
          Type.Object({
            name: BroadcastRoundFormNameSchema,
            syncIds: Type.String({
              description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
            }),
          }),
          Type.Object({
            name: BroadcastRoundFormNameSchema,
            syncUsers: Type.String({
              description: 'Up to 100 Lichess usernames, separated by spaces\n',
            }),
          }),
        ]),
        Type.Object({
          syncSource: Type.Optional(
            Type.Union(
              [
                Type.Literal('push'),
                Type.Literal('url'),
                Type.Literal('urls'),
                Type.Literal('ids'),
                Type.Literal('users'),
              ],
              { description: 'Where the games come from.\n', default: 'push' },
            ),
          ),
          startsAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1356998400070,
                () => 'must be >= 1356998400070',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startsAfterPrevious: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          delay: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 3600,
                () => 'must be <= 3600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('new'), Type.Literal('started'), Type.Literal('finished')], {
              description:
                'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
              default: 'new',
            }),
          ),
          rated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          customScoring: Type.Optional(
            Type.Object(
              {
                white: Type.Object({
                  win: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 10,
                      () => 'must be <= 10',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  draw: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 10,
                      () => 'must be <= 10',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                }),
                black: Type.Object({
                  win: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 10,
                      () => 'must be <= 10',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  draw: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 10,
                      () => 'must be <= 10',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                }),
              },
              { description: 'Scoring overrides for wins or draws.' },
            ),
          ),
          teamCustomScoring: Type.Optional(
            Type.Object(
              {
                win: Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                      (value) => Number(value) >= 0,
                      () => 'must be >= 0',
                    ),
                    (value) => Number(value) <= 10,
                    () => 'must be <= 10',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                draw: Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                      (value) => Number(value) >= 0,
                      () => 'must be >= 0',
                    ),
                    (value) => Number(value) <= 10,
                    () => 'must be <= 10',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              },
              { description: 'Scoring overrides for a team match win or draw.\n' },
            ),
          ),
          period: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 2,
                  () => 'must be >= 2',
                ),
                (value) => Number(value) <= 60,
                () => 'must be <= 60',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcast/round/:broadcastRoundId/edit',
    tbValidator(
      'param',
      Type.Object({ broadcastRoundId: Type.String({ minLength: 8, maxLength: 8 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        patch: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Intersect([
        Type.Union([
          Type.Object({ name: BroadcastRoundFormNameSchema }),
          Type.Object({
            name: BroadcastRoundFormNameSchema,
            syncUrl: Type.String({
              format: 'uri',
              description:
                'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
            }),
            onlyRound: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 999,
                  () => 'must be <= 999',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            slices: Type.Optional(
              Type.String({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              }),
            ),
          }),
          Type.Object({
            name: BroadcastRoundFormNameSchema,
            syncUrls: Type.String({
              description:
                'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
            }),
            onlyRound: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 999,
                  () => 'must be <= 999',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            slices: Type.Optional(
              Type.String({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              }),
            ),
          }),
          Type.Object({
            name: BroadcastRoundFormNameSchema,
            syncIds: Type.String({
              description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
            }),
          }),
          Type.Object({
            name: BroadcastRoundFormNameSchema,
            syncUsers: Type.String({
              description: 'Up to 100 Lichess usernames, separated by spaces\n',
            }),
          }),
        ]),
        Type.Object({
          syncSource: Type.Optional(
            Type.Union(
              [
                Type.Literal('push'),
                Type.Literal('url'),
                Type.Literal('urls'),
                Type.Literal('ids'),
                Type.Literal('users'),
              ],
              { description: 'Where the games come from.\n', default: 'push' },
            ),
          ),
          startsAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1356998400070,
                () => 'must be >= 1356998400070',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startsAfterPrevious: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          delay: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 3600,
                () => 'must be <= 3600',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('new'), Type.Literal('started'), Type.Literal('finished')], {
              description:
                'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
              default: 'new',
            }),
          ),
          rated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          customScoring: Type.Optional(
            Type.Object(
              {
                white: Type.Object({
                  win: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 10,
                      () => 'must be <= 10',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  draw: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 10,
                      () => 'must be <= 10',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                }),
                black: Type.Object({
                  win: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 10,
                      () => 'must be <= 10',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  draw: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 10,
                      () => 'must be <= 10',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                }),
              },
              { description: 'Scoring overrides for wins or draws.' },
            ),
          ),
          teamCustomScoring: Type.Optional(
            Type.Object(
              {
                win: Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                      (value) => Number(value) >= 0,
                      () => 'must be >= 0',
                    ),
                    (value) => Number(value) <= 10,
                    () => 'must be <= 10',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                draw: Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                      (value) => Number(value) >= 0,
                      () => 'must be >= 0',
                    ),
                    (value) => Number(value) <= 10,
                    () => 'must be <= 10',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              },
              { description: 'Scoring overrides for a team match win or draw.\n' },
            ),
          ),
          period: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 2,
                  () => 'must be >= 2',
                ),
                (value) => Number(value) <= 60,
                () => 'must be <= 60',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )

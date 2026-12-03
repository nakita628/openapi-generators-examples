import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BroadcastTourInfoSchema,
  BroadcastTiebreakExtendedCodeSchema,
  BroadcastRoundFormNameSchema,
} from '../components'

export const broadcastHandler = new Hono()
  .post(
    '/broadcast/new',
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .min(3)
          .max(80)
          .meta({
            description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
          }),
        info: BroadcastTourInfoSchema.exactOptional(),
        markdown: z
          .string()
          .max(20000)
          .meta({
            description: 'Optional long description of the broadcast. Markdown is supported.\n',
          })
          .exactOptional(),
        showScores: z
          .stringbool()
          .default(false)
          .meta({ description: 'Show players scores based on game results\n' })
          .exactOptional(),
        showRatingDiffs: z
          .stringbool()
          .default(false)
          .meta({ description: "Show player's rating diffs\n" })
          .exactOptional(),
        teamTable: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
          })
          .exactOptional(),
        visibility: z
          .enum(['public', 'unlisted', 'private'])
          .default('public')
          .meta({
            description:
              'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
          })
          .exactOptional(),
        players: z
          .string()
          .meta({
            description:
              'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
          })
          .exactOptional(),
        teams: z
          .string()
          .meta({
            description:
              'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
          })
          .exactOptional(),
        tier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(3), z.literal(4), z.literal(5)]),
          )
          .meta({
            description:
              'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
          })
          .exactOptional(),
        tiebreaks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BroadcastTiebreakExtendedCodeSchema).max(5),
          )
          .exactOptional(),
        grouping: z
          .object({
            info: z
              .object({
                name: z
                  .string()
                  .meta({ description: 'Name of the group', examples: ['Chess Olympiad | Open'] })
                  .exactOptional(),
                tours: z
                  .string()
                  .meta({
                    description:
                      'A linebreak separated list of tournament IDs to group together.\n',
                    examples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            scoreGroups: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .meta({
                        description:
                          'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                        examples: ['wYigbpXq,M5YHvpOX'],
                      }),
                  )
                  .max(10),
              )
              .meta({
                description:
                  "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
              })
              .exactOptional(),
          })
          .meta({ description: 'Group this broadcast along with others\n' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcast/:broadcastTournamentId/players',
    sValidator('param', z.object({ broadcastTournamentId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcast/:broadcastTournamentId/players/:playerId',
    sValidator(
      'param',
      z.object({ broadcastTournamentId: z.string().length(8), playerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcast/:broadcastTournamentId/teams/standings',
    sValidator('param', z.object({ broadcastTournamentId: z.string().length(8) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcast/:broadcastTournamentId/edit',
    sValidator('param', z.object({ broadcastTournamentId: z.string().length(8) })),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .min(3)
          .max(80)
          .meta({
            description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
          }),
        info: BroadcastTourInfoSchema.exactOptional(),
        markdown: z
          .string()
          .max(20000)
          .meta({
            description: 'Optional long description of the broadcast. Markdown is supported.\n',
          })
          .exactOptional(),
        showScores: z
          .stringbool()
          .default(false)
          .meta({ description: 'Show players scores based on game results\n' })
          .exactOptional(),
        showRatingDiffs: z
          .stringbool()
          .default(false)
          .meta({ description: "Show player's rating diffs\n" })
          .exactOptional(),
        teamTable: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
          })
          .exactOptional(),
        visibility: z
          .enum(['public', 'unlisted', 'private'])
          .default('public')
          .meta({
            description:
              'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
          })
          .exactOptional(),
        players: z
          .string()
          .meta({
            description:
              'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
          })
          .exactOptional(),
        teams: z
          .string()
          .meta({
            description:
              'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
          })
          .exactOptional(),
        tier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(3), z.literal(4), z.literal(5)]),
          )
          .meta({
            description:
              'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
          })
          .exactOptional(),
        tiebreaks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BroadcastTiebreakExtendedCodeSchema).max(5),
          )
          .exactOptional(),
        grouping: z
          .object({
            info: z
              .object({
                name: z
                  .string()
                  .meta({ description: 'Name of the group', examples: ['Chess Olympiad | Open'] })
                  .exactOptional(),
                tours: z
                  .string()
                  .meta({
                    description:
                      'A linebreak separated list of tournament IDs to group together.\n',
                    examples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            scoreGroups: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .meta({
                        description:
                          'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                        examples: ['wYigbpXq,M5YHvpOX'],
                      }),
                  )
                  .max(10),
              )
              .meta({
                description:
                  "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
              })
              .exactOptional(),
          })
          .meta({ description: 'Group this broadcast along with others\n' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcast/:broadcastTournamentId/new',
    sValidator('param', z.object({ broadcastTournamentId: z.string().length(8) })),
    sValidator(
      'form',
      z.intersection(
        z.union([
          z.object({ name: BroadcastRoundFormNameSchema }),
          z.object({
            name: BroadcastRoundFormNameSchema,
            syncUrl: z
              .url()
              .meta({
                description:
                  'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
              }),
            onlyRound: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(999),
              )
              .meta({
                description:
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              })
              .exactOptional(),
            slices: z
              .string()
              .meta({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              })
              .exactOptional(),
          }),
          z.object({
            name: BroadcastRoundFormNameSchema,
            syncUrls: z
              .string()
              .meta({
                description:
                  'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
              }),
            onlyRound: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(999),
              )
              .meta({
                description:
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              })
              .exactOptional(),
            slices: z
              .string()
              .meta({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              })
              .exactOptional(),
          }),
          z.object({
            name: BroadcastRoundFormNameSchema,
            syncIds: z
              .string()
              .meta({
                description:
                  'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
              }),
          }),
          z.object({
            name: BroadcastRoundFormNameSchema,
            syncUsers: z
              .string()
              .meta({ description: 'Up to 100 Lichess usernames, separated by spaces\n' }),
          }),
        ]),
        z.object({
          syncSource: z
            .enum(['push', 'url', 'urls', 'ids', 'users'])
            .default('push')
            .meta({ description: 'Where the games come from.\n' })
            .exactOptional(),
          startsAt: z.coerce
            .bigint()
            .pipe(z.int64().min(1356998400070n))
            .meta({
              description:
                'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
            })
            .exactOptional(),
          startsAfterPrevious: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'The start date is unknown, and the round will start automatically when the previous round completes.\n',
            })
            .exactOptional(),
          delay: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(3600),
            )
            .meta({
              description:
                "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
            })
            .exactOptional(),
          status: z
            .enum(['new', 'started', 'finished'])
            .default('new')
            .meta({
              description:
                'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
            })
            .exactOptional(),
          rated: z
            .stringbool()
            .default(true)
            .meta({
              description: "Whether the round is used when calculating players' rating changes.",
            })
            .exactOptional(),
          customScoring: z
            .object({
              white: z.object({
                win: z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0).max(10),
                ),
                draw: z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0).max(10),
                ),
              }),
              black: z.object({
                win: z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0).max(10),
                ),
                draw: z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0).max(10),
                ),
              }),
            })
            .meta({ description: 'Scoring overrides for wins or draws.' })
            .exactOptional(),
          teamCustomScoring: z
            .object({
              win: z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(10),
              ),
              draw: z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(10),
              ),
            })
            .meta({ description: 'Scoring overrides for a team match win or draw.\n' })
            .exactOptional(),
          period: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(2).max(60),
            )
            .meta({ description: '(Only for Admins) Waiting time for each poll.\n' })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcast/round/:broadcastRoundId/edit',
    sValidator('param', z.object({ broadcastRoundId: z.string().length(8) })),
    sValidator('query', z.object({ patch: z.stringbool().exactOptional() })),
    sValidator(
      'form',
      z.intersection(
        z.union([
          z.object({ name: BroadcastRoundFormNameSchema }),
          z.object({
            name: BroadcastRoundFormNameSchema,
            syncUrl: z
              .url()
              .meta({
                description:
                  'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
              }),
            onlyRound: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(999),
              )
              .meta({
                description:
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              })
              .exactOptional(),
            slices: z
              .string()
              .meta({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              })
              .exactOptional(),
          }),
          z.object({
            name: BroadcastRoundFormNameSchema,
            syncUrls: z
              .string()
              .meta({
                description:
                  'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
              }),
            onlyRound: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(999),
              )
              .meta({
                description:
                  'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              })
              .exactOptional(),
            slices: z
              .string()
              .meta({
                description:
                  'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
              })
              .exactOptional(),
          }),
          z.object({
            name: BroadcastRoundFormNameSchema,
            syncIds: z
              .string()
              .meta({
                description:
                  'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
              }),
          }),
          z.object({
            name: BroadcastRoundFormNameSchema,
            syncUsers: z
              .string()
              .meta({ description: 'Up to 100 Lichess usernames, separated by spaces\n' }),
          }),
        ]),
        z.object({
          syncSource: z
            .enum(['push', 'url', 'urls', 'ids', 'users'])
            .default('push')
            .meta({ description: 'Where the games come from.\n' })
            .exactOptional(),
          startsAt: z.coerce
            .bigint()
            .pipe(z.int64().min(1356998400070n))
            .meta({
              description:
                'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
            })
            .exactOptional(),
          startsAfterPrevious: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'The start date is unknown, and the round will start automatically when the previous round completes.\n',
            })
            .exactOptional(),
          delay: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(3600),
            )
            .meta({
              description:
                "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
            })
            .exactOptional(),
          status: z
            .enum(['new', 'started', 'finished'])
            .default('new')
            .meta({
              description:
                'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
            })
            .exactOptional(),
          rated: z
            .stringbool()
            .default(true)
            .meta({
              description: "Whether the round is used when calculating players' rating changes.",
            })
            .exactOptional(),
          customScoring: z
            .object({
              white: z.object({
                win: z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0).max(10),
                ),
                draw: z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0).max(10),
                ),
              }),
              black: z.object({
                win: z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0).max(10),
                ),
                draw: z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(0).max(10),
                ),
              }),
            })
            .meta({ description: 'Scoring overrides for wins or draws.' })
            .exactOptional(),
          teamCustomScoring: z
            .object({
              win: z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(10),
              ),
              draw: z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(10),
              ),
            })
            .meta({ description: 'Scoring overrides for a team match win or draw.\n' })
            .exactOptional(),
          period: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(2).max(60),
            )
            .meta({ description: '(Only for Admins) Waiting time for each poll.\n' })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

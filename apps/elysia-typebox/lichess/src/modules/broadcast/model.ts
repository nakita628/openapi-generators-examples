import { t, type UnwrapSchema } from 'elysia'
import {
  BroadcastCustomPointsPerColorSchema,
  BroadcastCustomScoringSchema,
  BroadcastPlayerEntrySchema,
  BroadcastRoundFormNameSchema,
  BroadcastTeamLeaderboardEntrySchema,
  BroadcastTourInfoSchema,
} from '../../components/schemas'

export const BroadcastModel = {
  broadcastTourCreateBody: t.Object({
    name: t.String({
      minLength: 3,
      maxLength: 80,
      description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
    }),
    info: t.Optional(BroadcastTourInfoSchema),
    markdown: t.Optional(
      t.String({
        maxLength: 20000,
        description: 'Optional long description of the broadcast. Markdown is supported.\n',
      }),
    ),
    showScores: t.Optional(
      t.BooleanString({
        description: 'Show players scores based on game results\n',
        default: false,
      }),
    ),
    showRatingDiffs: t.Optional(
      t.BooleanString({ description: "Show player's rating diffs\n", default: false }),
    ),
    teamTable: t.Optional(
      t.BooleanString({
        description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
        default: false,
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['public', 'unlisted', 'private'], {
        description:
          'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
        default: 'public',
      }),
    ),
    players: t.Optional(
      t.String({
        description:
          'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
      }),
    ),
    teams: t.Optional(
      t.String({
        description:
          'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
      }),
    ),
    tier: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('3'), t.Literal('4'), t.Literal('5')]),
            t.UnionEnum([3, 4, 5], {
              description:
                'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    tiebreaks: t.Optional(
      t.ArrayQuery(
        t.UnionEnum(
          [
            'AOB',
            'APPO',
            'APRO',
            'ARO',
            'ARO-C1',
            'ARO-C2',
            'ARO-M1',
            'ARO-M2',
            'BH',
            'BH-C1',
            'BH-C2',
            'BH-M1',
            'BH-M2',
            'BPG',
            'BWG',
            'DE',
            'FB',
            'FB-C1',
            'FB-C2',
            'FB-M1',
            'FB-M2',
            'KS',
            'PS',
            'PS-C1',
            'PS-C2',
            'PS-M1',
            'PS-M2',
            'PTP',
            'SB',
            'SB-C1',
            'SB-C2',
            'SB-M1',
            'SB-M2',
            'TPR',
            'WON',
          ],
          { description: 'Extended tiebreak code', default: undefined },
        ),
        { maxItems: 5 },
      ),
    ),
    grouping: t.Optional(
      t.Object(
        {
          info: t.Optional(
            t.Object({
              name: t.Optional(
                t.String({ example: 'Chess Olympiad | Open', description: 'Name of the group' }),
              ),
              tours: t.Optional(
                t.String({
                  example: 'wYigbpXq\nM5YHvpOX\nq6ezoCXP\n',
                  description: 'A linebreak separated list of tournament IDs to group together.\n',
                }),
              ),
            }),
          ),
          scoreGroups: t.Optional(
            t.ArrayQuery(
              t.String({
                example: 'wYigbpXq,M5YHvpOX',
                description:
                  'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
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
  broadcastPlayersGetParams: t.Object({
    broadcastTournamentId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  broadcastPlayersGetResponse200: t.Array(BroadcastPlayerEntrySchema),
  broadcastPlayerGetParams: t.Object({
    broadcastTournamentId: t.String({ minLength: 8, maxLength: 8 }),
    playerId: t.String(),
  }),
  broadcastTeamLeaderboardGetParams: t.Object({
    broadcastTournamentId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  broadcastTeamLeaderboardGetResponse200: t.Array(BroadcastTeamLeaderboardEntrySchema),
  broadcastTourUpdateParams: t.Object({
    broadcastTournamentId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  broadcastTourUpdateBody: t.Object({
    name: t.String({
      minLength: 3,
      maxLength: 80,
      description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
    }),
    info: t.Optional(BroadcastTourInfoSchema),
    markdown: t.Optional(
      t.String({
        maxLength: 20000,
        description: 'Optional long description of the broadcast. Markdown is supported.\n',
      }),
    ),
    showScores: t.Optional(
      t.BooleanString({
        description: 'Show players scores based on game results\n',
        default: false,
      }),
    ),
    showRatingDiffs: t.Optional(
      t.BooleanString({ description: "Show player's rating diffs\n", default: false }),
    ),
    teamTable: t.Optional(
      t.BooleanString({
        description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
        default: false,
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['public', 'unlisted', 'private'], {
        description:
          'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
        default: 'public',
      }),
    ),
    players: t.Optional(
      t.String({
        description:
          'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
      }),
    ),
    teams: t.Optional(
      t.String({
        description:
          'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
      }),
    ),
    tier: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('3'), t.Literal('4'), t.Literal('5')]),
            t.UnionEnum([3, 4, 5], {
              description:
                'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    tiebreaks: t.Optional(
      t.ArrayQuery(
        t.UnionEnum(
          [
            'AOB',
            'APPO',
            'APRO',
            'ARO',
            'ARO-C1',
            'ARO-C2',
            'ARO-M1',
            'ARO-M2',
            'BH',
            'BH-C1',
            'BH-C2',
            'BH-M1',
            'BH-M2',
            'BPG',
            'BWG',
            'DE',
            'FB',
            'FB-C1',
            'FB-C2',
            'FB-M1',
            'FB-M2',
            'KS',
            'PS',
            'PS-C1',
            'PS-C2',
            'PS-M1',
            'PS-M2',
            'PTP',
            'SB',
            'SB-C1',
            'SB-C2',
            'SB-M1',
            'SB-M2',
            'TPR',
            'WON',
          ],
          { description: 'Extended tiebreak code', default: undefined },
        ),
        { maxItems: 5 },
      ),
    ),
    grouping: t.Optional(
      t.Object(
        {
          info: t.Optional(
            t.Object({
              name: t.Optional(
                t.String({ example: 'Chess Olympiad | Open', description: 'Name of the group' }),
              ),
              tours: t.Optional(
                t.String({
                  example: 'wYigbpXq\nM5YHvpOX\nq6ezoCXP\n',
                  description: 'A linebreak separated list of tournament IDs to group together.\n',
                }),
              ),
            }),
          ),
          scoreGroups: t.Optional(
            t.ArrayQuery(
              t.String({
                example: 'wYigbpXq,M5YHvpOX',
                description:
                  'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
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
  broadcastRoundCreateParams: t.Object({
    broadcastTournamentId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  broadcastRoundCreateBody: t.Intersect([
    t.Union([
      t.Object({ name: BroadcastRoundFormNameSchema }, { title: 'send games via push' }),
      t.Object(
        {
          name: BroadcastRoundFormNameSchema,
          syncUrl: t.String({
            format: 'uri',
            description:
              'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
          }),
          onlyRound: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 999,
              description:
                'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
          ),
          slices: t.Optional(
            t.String({
              description:
                'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
          ),
        },
        { title: 'retrieve games via PGN url' },
      ),
      t.Object(
        {
          name: BroadcastRoundFormNameSchema,
          syncUrls: t.String({
            description:
              'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
          }),
          onlyRound: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 999,
              description:
                'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
          ),
          slices: t.Optional(
            t.String({
              description:
                'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
          ),
        },
        { title: 'retrieve games via mutiple PGN urls' },
      ),
      t.Object(
        {
          name: BroadcastRoundFormNameSchema,
          syncIds: t.String({
            description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
          }),
        },
        { title: 'retrieve games via Lichess game IDs' },
      ),
      t.Object(
        {
          name: BroadcastRoundFormNameSchema,
          syncUsers: t.String({
            description: 'Up to 100 Lichess usernames, separated by spaces\n',
          }),
        },
        { title: 'retrieve games via Lichess usernames' },
      ),
    ]),
    t.Object({
      syncSource: t.Optional(
        t.UnionEnum(['push', 'url', 'urls', 'ids', 'users'], {
          description: 'Where the games come from.\n',
          default: 'push',
        }),
      ),
      startsAt: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1356998400070,
          maximum: 9007199254740991,
          description:
            'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
        }),
      ),
      startsAfterPrevious: t.Optional(
        t.Boolean({
          description:
            'The start date is unknown, and the round will start automatically when the previous round completes.\n',
          default: false,
        }),
      ),
      delay: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 3600,
          description:
            "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['new', 'started', 'finished'], {
          description:
            'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
          default: 'new',
        }),
      ),
      rated: t.Optional(
        t.Boolean({
          description: "Whether the round is used when calculating players' rating changes.",
          default: true,
        }),
      ),
      customScoring: t.Optional(BroadcastCustomScoringSchema),
      teamCustomScoring: t.Optional(BroadcastCustomPointsPerColorSchema),
      period: t.Optional(
        t.Integer({
          minimum: 2,
          maximum: 60,
          description: '(Only for Admins) Waiting time for each poll.\n',
        }),
      ),
    }),
  ]),
  broadcastRoundUpdateParams: t.Object({
    broadcastRoundId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  broadcastRoundUpdateQuery: t.Object({ patch: t.Optional(t.Boolean()) }),
  broadcastRoundUpdateBody: t.Intersect([
    t.Union([
      t.Object({ name: BroadcastRoundFormNameSchema }, { title: 'send games via push' }),
      t.Object(
        {
          name: BroadcastRoundFormNameSchema,
          syncUrl: t.String({
            format: 'uri',
            description:
              'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
          }),
          onlyRound: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 999,
              description:
                'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
          ),
          slices: t.Optional(
            t.String({
              description:
                'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
          ),
        },
        { title: 'retrieve games via PGN url' },
      ),
      t.Object(
        {
          name: BroadcastRoundFormNameSchema,
          syncUrls: t.String({
            description:
              'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
          }),
          onlyRound: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 999,
              description:
                'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
          ),
          slices: t.Optional(
            t.String({
              description:
                'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
          ),
        },
        { title: 'retrieve games via mutiple PGN urls' },
      ),
      t.Object(
        {
          name: BroadcastRoundFormNameSchema,
          syncIds: t.String({
            description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
          }),
        },
        { title: 'retrieve games via Lichess game IDs' },
      ),
      t.Object(
        {
          name: BroadcastRoundFormNameSchema,
          syncUsers: t.String({
            description: 'Up to 100 Lichess usernames, separated by spaces\n',
          }),
        },
        { title: 'retrieve games via Lichess usernames' },
      ),
    ]),
    t.Object({
      syncSource: t.Optional(
        t.UnionEnum(['push', 'url', 'urls', 'ids', 'users'], {
          description: 'Where the games come from.\n',
          default: 'push',
        }),
      ),
      startsAt: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1356998400070,
          maximum: 9007199254740991,
          description:
            'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
        }),
      ),
      startsAfterPrevious: t.Optional(
        t.Boolean({
          description:
            'The start date is unknown, and the round will start automatically when the previous round completes.\n',
          default: false,
        }),
      ),
      delay: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 3600,
          description:
            "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['new', 'started', 'finished'], {
          description:
            'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
          default: 'new',
        }),
      ),
      rated: t.Optional(
        t.Boolean({
          description: "Whether the round is used when calculating players' rating changes.",
          default: true,
        }),
      ),
      customScoring: t.Optional(BroadcastCustomScoringSchema),
      teamCustomScoring: t.Optional(BroadcastCustomPointsPerColorSchema),
      period: t.Optional(
        t.Integer({
          minimum: 2,
          maximum: 60,
          description: '(Only for Admins) Waiting time for each poll.\n',
        }),
      ),
    }),
  ]),
} as const

export type BroadcastModel = {
  [k in keyof typeof BroadcastModel]: UnwrapSchema<(typeof BroadcastModel)[k]>
}

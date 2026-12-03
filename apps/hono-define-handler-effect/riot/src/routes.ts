import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Struct({
      status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const AccountV1AccountDtoSchema = Schema.Struct({
  puuid: Schema.String.annotate({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
  gameName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field may be excluded from the response if the account doesn't have a gameName.",
    }),
  ),
  tagLine: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field may be excluded from the response if the account doesn't have a tagLine.",
    }),
  ),
})

export type AccountV1AccountDto = Schema.Schema.Type<typeof AccountV1AccountDtoSchema>

export const AccountV1AccountRegionDTOSchema = Schema.Struct({
  puuid: Schema.String.annotate({
    description: 'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
  }),
  game: Schema.String.annotate({ description: 'Game to lookup active region' }),
  region: Schema.String.annotate({ description: 'Player active region' }),
}).annotate({ description: 'Account region' })

export type AccountV1AccountRegionDTO = Schema.Schema.Type<typeof AccountV1AccountRegionDTOSchema>

export const AccountV1ActiveShardDtoSchema = Schema.Struct({
  puuid: Schema.String,
  game: Schema.String,
  activeShard: Schema.String,
})

export type AccountV1ActiveShardDto = Schema.Schema.Type<typeof AccountV1ActiveShardDtoSchema>

export const ChampionMasteryV4RewardConfigDtoSchema = Schema.Struct({
  rewardValue: Schema.String.annotate({ description: 'Reward value' }),
  rewardType: Schema.String.annotate({ description: 'Reward type' }),
  maximumReward: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximun reward' }),
}).annotate({ description: 'This object contains required reward config information.' })

export type ChampionMasteryV4RewardConfigDto = Schema.Schema.Type<
  typeof ChampionMasteryV4RewardConfigDtoSchema
>

export const ChampionMasteryV4NextSeasonMilestonesDtoSchema = Schema.Struct({
  requireGradeCounts: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  rewardMarks: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Reward marks.' }),
  bonus: Schema.Boolean.annotate({ description: 'Bonus.' }),
  rewardConfig: Schema.optionalKey(
    ChampionMasteryV4RewardConfigDtoSchema.annotate({ description: 'Reward configuration.' }),
  ),
  totalGamesRequires: Schema.Number.check(Schema.isInt32()),
}).annotate({ description: 'This object contains required next season milestone information.' })

export type ChampionMasteryV4NextSeasonMilestonesDto = Schema.Schema.Type<
  typeof ChampionMasteryV4NextSeasonMilestonesDtoSchema
>

export const ChampionMasteryV4ChampionMasteryDtoSchema = Schema.Struct({
  puuid: Schema.String.annotate({
    description: 'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
  }),
  championPointsUntilNextLevel: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion.',
    }),
  chestGranted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is chest granted for this champion or not in current season.',
    }),
  ),
  championId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Champion ID for this entry.' }),
  lastPlayTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Last time this champion was played by this player - in Unix milliseconds time format.',
    }),
  championLevel: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Champion level for specified player and champion combination.',
  }),
  championPoints: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Total number of champion points for this player and champion combination - they are used to determine championLevel.',
  }),
  championPointsSinceLastLevel: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of points earned since current level has been achieved.' }),
  markRequiredForNextLevel: Schema.Number.check(Schema.isInt32()),
  championSeasonMilestone: Schema.Number.check(Schema.isInt32()),
  nextSeasonMilestone: ChampionMasteryV4NextSeasonMilestonesDtoSchema,
  tokensEarned: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0.',
  }),
  milestoneGrades: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    'This object contains single Champion Mastery information for player and champion combination.',
})

export type ChampionMasteryV4ChampionMasteryDto = Schema.Schema.Type<
  typeof ChampionMasteryV4ChampionMasteryDtoSchema
>

export const ChampionV3ChampionInfoSchema = Schema.Struct({
  newplayer: Schema.Array(Schema.Number.check(Schema.isInt32())),
  sr: Schema.Array(Schema.Number.check(Schema.isInt32())),
})

export type ChampionV3ChampionInfo = Schema.Schema.Type<typeof ChampionV3ChampionInfoSchema>

export const ChampionV3ArraySchema = Schema.Struct({}).annotate({ description: 'UNKNOWN TYPE.' })

export type ChampionV3Array = Schema.Schema.Type<typeof ChampionV3ArraySchema>

export const ClashV1PlayerDtoSchema = Schema.Struct({
  puuid: Schema.String,
  teamId: Schema.optionalKey(Schema.String),
  position: Schema.Literals([
    'UNSELECTED',
    'FILL',
    'TOP',
    'JUNGLE',
    'MIDDLE',
    'BOTTOM',
    'UTILITY',
  ]).annotate({
    description: '(Legal values:  UNSELECTED,  FILL,  TOP,  JUNGLE,  MIDDLE,  BOTTOM,  UTILITY)',
  }),
  role: Schema.Literals(['CAPTAIN', 'MEMBER']).annotate({
    description: '(Legal values:  CAPTAIN,  MEMBER)',
  }),
})

export type ClashV1PlayerDto = Schema.Schema.Type<typeof ClashV1PlayerDtoSchema>

export const ClashV1TeamDtoSchema = Schema.Struct({
  id: Schema.String,
  tournamentId: Schema.Number.check(Schema.isInt32()),
  name: Schema.String,
  iconId: Schema.Number.check(Schema.isInt32()),
  tier: Schema.Number.check(Schema.isInt32()),
  captain: Schema.String.annotate({ description: 'Summoner ID of the team captain.' }),
  abbreviation: Schema.String,
  players: Schema.Array(ClashV1PlayerDtoSchema).annotate({ description: 'Team members.' }),
})

export type ClashV1TeamDto = Schema.Schema.Type<typeof ClashV1TeamDtoSchema>

export const ClashV1TournamentPhaseDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  registrationTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  startTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  cancelled: Schema.Boolean,
})

export type ClashV1TournamentPhaseDto = Schema.Schema.Type<typeof ClashV1TournamentPhaseDtoSchema>

export const ClashV1TournamentDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  themeId: Schema.Number.check(Schema.isInt32()),
  nameKey: Schema.String,
  nameKeySecondary: Schema.String,
  schedule: Schema.Array(ClashV1TournamentPhaseDtoSchema).annotate({
    description: 'Tournament phase.',
  }),
})

export type ClashV1TournamentDto = Schema.Schema.Type<typeof ClashV1TournamentDtoSchema>

export const LeagueExpV4MiniSeriesDTOSchema = Schema.Struct({
  losses: Schema.Number.check(Schema.isInt32()),
  progress: Schema.String,
  target: Schema.Number.check(Schema.isInt32()),
  wins: Schema.Number.check(Schema.isInt32()),
})

export type LeagueExpV4MiniSeriesDTO = Schema.Schema.Type<typeof LeagueExpV4MiniSeriesDTOSchema>

export const LeagueExpV4LeagueEntryDTOSchema = Schema.Struct({
  leagueId: Schema.optionalKey(Schema.String),
  summonerId: Schema.optionalKey(
    Schema.String.annotate({ description: "Player's summonerId (Encrypted)" }),
  ),
  puuid: Schema.String.annotate({ description: "Player's encrypted puuid." }),
  queueType: Schema.String,
  tier: Schema.String,
  rank: Schema.String.annotate({ description: "The player's division within a tier." }),
  leaguePoints: Schema.Number.check(Schema.isInt32()),
  wins: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Winning team on Summoners Rift. First placement in Teamfight Tactics.',
  }),
  losses: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Losing team on Summoners Rift. Second through eighth placement in Teamfight Tactics.',
  }),
  hotStreak: Schema.Boolean,
  veteran: Schema.Boolean,
  freshBlood: Schema.Boolean,
  inactive: Schema.Boolean,
  miniSeries: Schema.optionalKey(LeagueExpV4MiniSeriesDTOSchema),
})

export type LeagueExpV4LeagueEntryDTO = Schema.Schema.Type<typeof LeagueExpV4LeagueEntryDTOSchema>

export const LeagueV4MiniSeriesDTOSchema = Schema.Struct({
  losses: Schema.Number.check(Schema.isInt32()),
  progress: Schema.String,
  target: Schema.Number.check(Schema.isInt32()),
  wins: Schema.Number.check(Schema.isInt32()),
})

export type LeagueV4MiniSeriesDTO = Schema.Schema.Type<typeof LeagueV4MiniSeriesDTOSchema>

export const LeagueV4LeagueItemDTOSchema = Schema.Struct({
  freshBlood: Schema.Boolean,
  wins: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Winning team on Summoners Rift.',
  }),
  miniSeries: Schema.optionalKey(LeagueV4MiniSeriesDTOSchema),
  inactive: Schema.Boolean,
  veteran: Schema.Boolean,
  hotStreak: Schema.Boolean,
  rank: Schema.String,
  leaguePoints: Schema.Number.check(Schema.isInt32()),
  losses: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Losing team on Summoners Rift.',
  }),
  puuid: Schema.String.annotate({ description: "Player's encrypted puuid." }),
  summonerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
    }),
  ),
})

export type LeagueV4LeagueItemDTO = Schema.Schema.Type<typeof LeagueV4LeagueItemDTOSchema>

export const LeagueV4LeagueListDTOSchema = Schema.Struct({
  leagueId: Schema.optionalKey(Schema.String),
  entries: Schema.Array(LeagueV4LeagueItemDTOSchema),
  tier: Schema.String,
  name: Schema.optionalKey(Schema.String),
  queue: Schema.optionalKey(Schema.String),
})

export type LeagueV4LeagueListDTO = Schema.Schema.Type<typeof LeagueV4LeagueListDTOSchema>

export const LeagueV4LeagueEntryDTOSchema = Schema.Struct({
  leagueId: Schema.optionalKey(Schema.String),
  puuid: Schema.String.annotate({ description: "Player's encrypted puuid." }),
  queueType: Schema.String,
  tier: Schema.optionalKey(Schema.String),
  rank: Schema.optionalKey(
    Schema.String.annotate({ description: "The player's division within a tier." }),
  ),
  leaguePoints: Schema.Number.check(Schema.isInt32()),
  wins: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Winning team on Summoners Rift.',
  }),
  losses: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Losing team on Summoners Rift.',
  }),
  hotStreak: Schema.Boolean,
  veteran: Schema.Boolean,
  freshBlood: Schema.Boolean,
  inactive: Schema.Boolean,
  miniSeries: Schema.optionalKey(LeagueV4MiniSeriesDTOSchema),
  summonerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
    }),
  ),
})

export type LeagueV4LeagueEntryDTO = Schema.Schema.Type<typeof LeagueV4LeagueEntryDTOSchema>

export const LolChallengesV1ChallengeConfigInfoDtoSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  localizedNames: Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
  state: Schema.Literals(['DISABLED', 'HIDDEN', 'ENABLED', 'ARCHIVED']).annotate({
    description:
      'DISABLED - not visible and not calculated, HIDDEN - not visible, but calculated, ENABLED - visible and calculated, ARCHIVED - visible, but not calculated',
  }),
  tracking: Schema.optionalKey(
    Schema.Literals(['LIFETIME', 'SEASON']).annotate({
      description:
        'LIFETIME - stats are incremented without reset, SEASON - stats are accumulated by season and reset at the beginning of new season',
    }),
  ),
  startTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  endTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  leaderboard: Schema.Boolean,
  thresholds: Schema.Record(Schema.String, Schema.Number),
})

export type LolChallengesV1ChallengeConfigInfoDto = Schema.Schema.Type<
  typeof LolChallengesV1ChallengeConfigInfoDtoSchema
>

export const LolChallengesV1StateSchema = Schema.Struct({}).annotate({
  description:
    'DISABLED - not visible and not calculated,\nHIDDEN - not visible, but calculated,\nENABLED - visible and calculated,\nARCHIVED - visible, but not calculated',
})

export type LolChallengesV1State = Schema.Schema.Type<typeof LolChallengesV1StateSchema>

export const LolChallengesV1TrackingSchema = Schema.Struct({}).annotate({
  description:
    'LIFETIME - stats are incremented without reset,\nSEASON - stats are accumulated by season and reset at the beginning of new season',
})

export type LolChallengesV1Tracking = Schema.Schema.Type<typeof LolChallengesV1TrackingSchema>

export const LolChallengesV1ApexPlayerInfoDtoSchema = Schema.Struct({
  puuid: Schema.String,
  value: Schema.Number,
  position: Schema.Number.check(Schema.isInt32()),
})

export type LolChallengesV1ApexPlayerInfoDto = Schema.Schema.Type<
  typeof LolChallengesV1ApexPlayerInfoDtoSchema
>

export const LolChallengesV1LevelSchema = Schema.Struct({}).annotate({
  description:
    '0 NONE,\n1 IRON,\n2 BRONZE,\n3 SILVER,\n4 GOLD,\n5 PLATINUM,\n6 DIAMOND,\n7 MASTER,\n8 GRANDMASTER,\n9 CHALLENGER',
})

export type LolChallengesV1Level = Schema.Schema.Type<typeof LolChallengesV1LevelSchema>

export const LolChallengesV1ChallengeInfoDtoSchema = Schema.Struct({
  percentile: Schema.Number,
  playersInLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  achievedTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  value: Schema.Number,
  challengeId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  level: Schema.Literals([
    'NONE',
    'IRON',
    'BRONZE',
    'SILVER',
    'GOLD',
    'PLATINUM',
    'DIAMOND',
    'MASTER',
    'GRANDMASTER',
    'CHALLENGER',
    'HIGHEST_NOT_LEADERBOARD_ONLY',
    'HIGHEST',
    'LOWEST',
  ]).annotate({
    description:
      '(Legal values:  NONE,  IRON,  BRONZE,  SILVER,  GOLD,  PLATINUM,  DIAMOND,  MASTER,  GRANDMASTER,  CHALLENGER,  HIGHEST_NOT_LEADERBOARD_ONLY,  HIGHEST,  LOWEST)',
  }),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type LolChallengesV1ChallengeInfoDto = Schema.Schema.Type<
  typeof LolChallengesV1ChallengeInfoDtoSchema
>

export const LolChallengesV1PlayerClientPreferencesDtoSchema = Schema.Struct({
  bannerAccent: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  challengeIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  crestBorder: Schema.optionalKey(Schema.String),
  prestigeCrestBorderLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type LolChallengesV1PlayerClientPreferencesDto = Schema.Schema.Type<
  typeof LolChallengesV1PlayerClientPreferencesDtoSchema
>

export const LolChallengesV1ChallengePointDtoSchema = Schema.Struct({
  level: Schema.String,
  current: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  max: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  percentile: Schema.optionalKey(Schema.Number),
  position: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type LolChallengesV1ChallengePointDto = Schema.Schema.Type<
  typeof LolChallengesV1ChallengePointDtoSchema
>

export const LolChallengesV1PlayerInfoDtoSchema = Schema.Struct({
  challenges: Schema.Array(LolChallengesV1ChallengeInfoDtoSchema),
  preferences: LolChallengesV1PlayerClientPreferencesDtoSchema,
  totalPoints: LolChallengesV1ChallengePointDtoSchema,
  categoryPoints: Schema.Record(Schema.String, LolChallengesV1ChallengePointDtoSchema),
})

export type LolChallengesV1PlayerInfoDto = Schema.Schema.Type<
  typeof LolChallengesV1PlayerInfoDtoSchema
>

export const LolRsoMatchV1MatchDtoSchema = Schema.Struct({}).annotate({
  description: 'UNKNOWN TYPE.',
})

export type LolRsoMatchV1MatchDto = Schema.Schema.Type<typeof LolRsoMatchV1MatchDtoSchema>

export const LolRsoMatchV1TimelineDtoSchema = Schema.Struct({}).annotate({
  description: 'UNKNOWN TYPE.',
})

export type LolRsoMatchV1TimelineDto = Schema.Schema.Type<typeof LolRsoMatchV1TimelineDtoSchema>

export const LolStatusV4ContentDtoSchema = Schema.Struct({
  locale: Schema.String,
  content: Schema.String,
})

export type LolStatusV4ContentDto = Schema.Schema.Type<typeof LolStatusV4ContentDtoSchema>

export const LolStatusV4UpdateDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  author: Schema.String,
  publish: Schema.Boolean,
  publish_locations: Schema.Array(Schema.Literals(['riotclient', 'riotstatus', 'game'])).annotate({
    description: '(Legal values: riotclient, riotstatus, game)',
  }),
  translations: Schema.Array(LolStatusV4ContentDtoSchema),
  created_at: Schema.String,
  updated_at: Schema.String,
})

export type LolStatusV4UpdateDto = Schema.Schema.Type<typeof LolStatusV4UpdateDtoSchema>

export const LolStatusV4StatusDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  maintenance_status: Schema.optionalKey(
    Schema.Literals(['scheduled', 'in_progress', 'complete']).annotate({
      description: '(Legal values:  scheduled,  in_progress,  complete)',
    }),
  ),
  incident_severity: Schema.optionalKey(
    Schema.Literals(['info', 'warning', 'critical']).annotate({
      description: '(Legal values:  info,  warning,  critical)',
    }),
  ),
  titles: Schema.Array(LolStatusV4ContentDtoSchema),
  updates: Schema.Array(LolStatusV4UpdateDtoSchema),
  created_at: Schema.String,
  archive_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  platforms: Schema.Array(
    Schema.Literals(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch']),
  ).annotate({ description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' }),
})

export type LolStatusV4StatusDto = Schema.Schema.Type<typeof LolStatusV4StatusDtoSchema>

export const LolStatusV4PlatformDataDtoSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  locales: Schema.Array(Schema.String),
  maintenances: Schema.Array(LolStatusV4StatusDtoSchema),
  incidents: Schema.Array(LolStatusV4StatusDtoSchema),
})

export type LolStatusV4PlatformDataDto = Schema.Schema.Type<typeof LolStatusV4PlatformDataDtoSchema>

export const LorDeckV1DeckDtoSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  code: Schema.String,
})

export type LorDeckV1DeckDto = Schema.Schema.Type<typeof LorDeckV1DeckDtoSchema>

export const LorDeckV1NewDeckDtoSchema = Schema.Struct({ name: Schema.String, code: Schema.String })

export type LorDeckV1NewDeckDto = Schema.Schema.Type<typeof LorDeckV1NewDeckDtoSchema>

export const LorInventoryV1CardDtoSchema = Schema.Struct({
  code: Schema.String,
  count: Schema.String,
})

export type LorInventoryV1CardDto = Schema.Schema.Type<typeof LorInventoryV1CardDtoSchema>

export const LorMatchV1MetadataDtoSchema = Schema.Struct({
  data_version: Schema.String.annotate({ description: 'Match data version.' }),
  match_id: Schema.String.annotate({ description: 'Match id.' }),
  participants: Schema.Array(Schema.String).annotate({
    description: 'A list of participant PUUIDs.',
  }),
})

export type LorMatchV1MetadataDto = Schema.Schema.Type<typeof LorMatchV1MetadataDtoSchema>

export const LorMatchV1PlayerDtoSchema = Schema.Struct({
  puuid: Schema.String,
  deck_id: Schema.String,
  deck_code: Schema.String.annotate({
    description: 'Code for the deck played. Refer to LOR documentation for details on deck codes.',
  }),
  factions: Schema.Array(Schema.String),
  game_outcome: Schema.String,
  order_of_play: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The order in which the players took turns.',
  }),
})

export type LorMatchV1PlayerDto = Schema.Schema.Type<typeof LorMatchV1PlayerDtoSchema>

export const LorMatchV1InfoDtoSchema = Schema.Struct({
  game_mode: Schema.Literals(['Constructed', 'Expeditions', 'Tutorial']).annotate({
    description: '(Legal values:  Constructed,  Expeditions,  Tutorial)',
  }),
  game_type: Schema.Literals([
    'Ranked',
    'Normal',
    'AI',
    'Tutorial',
    'VanillaTrial',
    'Singleton',
    'StandardGauntlet',
  ]).annotate({
    description:
      '(Legal values:  Ranked,  Normal,  AI,  Tutorial,  VanillaTrial,  Singleton,  StandardGauntlet)',
  }),
  game_start_time_utc: Schema.String,
  game_version: Schema.String,
  game_format: Schema.Literals(['standard', 'eternal']).annotate({
    description: '(Legal values:  standard,  eternal)',
  }),
  players: Schema.Array(LorMatchV1PlayerDtoSchema),
  total_turn_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total turns taken by both players.',
  }),
})

export type LorMatchV1InfoDto = Schema.Schema.Type<typeof LorMatchV1InfoDtoSchema>

export const LorMatchV1MatchDtoSchema = Schema.Struct({
  metadata: LorMatchV1MetadataDtoSchema.annotate({ description: 'Match metadata.' }),
  info: LorMatchV1InfoDtoSchema.annotate({ description: 'Match info.' }),
})

export type LorMatchV1MatchDto = Schema.Schema.Type<typeof LorMatchV1MatchDtoSchema>

export const LorRankedV1PlayerDtoSchema = Schema.Struct({
  name: Schema.String,
  rank: Schema.Number.check(Schema.isInt32()),
  lp: Schema.Number.check(Schema.isInt32()).annotate({ description: 'League points.' }),
})

export type LorRankedV1PlayerDto = Schema.Schema.Type<typeof LorRankedV1PlayerDtoSchema>

export const LorRankedV1LeaderboardDtoSchema = Schema.Struct({
  players: Schema.Array(LorRankedV1PlayerDtoSchema).annotate({
    description: 'A list of players in Master tier.',
  }),
})

export type LorRankedV1LeaderboardDto = Schema.Schema.Type<typeof LorRankedV1LeaderboardDtoSchema>

export const LorStatusV1ContentDtoSchema = Schema.Struct({
  locale: Schema.String,
  content: Schema.String,
})

export type LorStatusV1ContentDto = Schema.Schema.Type<typeof LorStatusV1ContentDtoSchema>

export const LorStatusV1UpdateDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  author: Schema.String,
  publish: Schema.Boolean,
  publish_locations: Schema.Array(Schema.Literals(['riotclient', 'riotstatus', 'game'])).annotate({
    description: '(Legal values: riotclient, riotstatus, game)',
  }),
  translations: Schema.Array(LorStatusV1ContentDtoSchema),
  created_at: Schema.String,
  updated_at: Schema.String,
})

export type LorStatusV1UpdateDto = Schema.Schema.Type<typeof LorStatusV1UpdateDtoSchema>

export const LorStatusV1StatusDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  maintenance_status: Schema.Literals(['scheduled', 'in_progress', 'complete']).annotate({
    description: '(Legal values:  scheduled,  in_progress,  complete)',
  }),
  incident_severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
    description: '(Legal values:  info,  warning,  critical)',
  }),
  titles: Schema.Array(LorStatusV1ContentDtoSchema),
  updates: Schema.Array(LorStatusV1UpdateDtoSchema),
  created_at: Schema.String,
  archive_at: Schema.String,
  updated_at: Schema.String,
  platforms: Schema.Array(
    Schema.Literals(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch']),
  ).annotate({ description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' }),
})

export type LorStatusV1StatusDto = Schema.Schema.Type<typeof LorStatusV1StatusDtoSchema>

export const LorStatusV1PlatformDataDtoSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  locales: Schema.Array(Schema.String),
  maintenances: Schema.Array(LorStatusV1StatusDtoSchema),
  incidents: Schema.Array(LorStatusV1StatusDtoSchema),
})

export type LorStatusV1PlatformDataDto = Schema.Schema.Type<typeof LorStatusV1PlatformDataDtoSchema>

export const MatchV5ReplayDTOSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total of replay files' }),
  matchFileURLs: Schema.Array(Schema.String),
})

export type MatchV5ReplayDTO = Schema.Schema.Type<typeof MatchV5ReplayDTOSchema>

export const MatchV5MetadataDtoSchema = Schema.Struct({
  dataVersion: Schema.String.annotate({ description: 'Match data version.' }),
  matchId: Schema.String.annotate({ description: 'Match id.' }),
  participants: Schema.Array(Schema.String).annotate({
    description: 'A list of participant PUUIDs.',
  }),
})

export type MatchV5MetadataDto = Schema.Schema.Type<typeof MatchV5MetadataDtoSchema>

export const MatchV5ChallengesDtoSchema = Schema.Struct({
  '12AssistStreakCount': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  baronBuffGoldAdvantageOverThreshold: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  controlWardTimeCoverageInRiverOrEnemyHalf: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  earliestBaron: Schema.optionalKey(Schema.Number),
  earliestDragonTakedown: Schema.optionalKey(Schema.Number),
  earliestElderDragon: Schema.optionalKey(Schema.Number),
  earlyLaningPhaseGoldExpAdvantage: Schema.optionalKey(Schema.Number),
  fasterSupportQuestCompletion: Schema.optionalKey(Schema.Literals([0, 1])),
  fastestLegendary: Schema.optionalKey(Schema.Number),
  hadAfkTeammate: Schema.optionalKey(Schema.Literals([0, 1])),
  highestChampionDamage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  highestCrowdControlScore: Schema.optionalKey(Schema.Literals([0, 1])),
  highestWardKills: Schema.optionalKey(Schema.Literals([0, 1])),
  junglerKillsEarlyJungle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killsOnLanersEarlyJungleAsJungler: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  laningPhaseGoldExpAdvantage: Schema.optionalKey(Schema.Literals([0, 1])),
  legendaryCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  maxCsAdvantageOnLaneOpponent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  maxLevelLeadLaneOpponent: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  mostWardsDestroyedOneSweeper: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  mythicItemUsed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  playedChampSelectPosition: Schema.optionalKey(Schema.Literals([0, 1])),
  soloTurretsLategame: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  takedownsFirst25Minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  teleportTakedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  thirdInhibitorDestroyedTime: Schema.optionalKey(Schema.Number),
  threeWardsOneSweeperCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  visionScoreAdvantageLaneOpponent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  InfernalScalePickup: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  fistBumpParticipation: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  voidMonsterKill: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  abilityUses: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  acesBefore15Minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  alliedJungleMonsterKills: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  baronTakedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  blastConeOppositeOpponentCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  bountyGold: Schema.optionalKey(Schema.Number),
  buffsStolen: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  completeSupportQuestInTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  controlWardsPlaced: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  damagePerMinute: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  damageTakenOnTeamPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  dancedWithRiftHerald: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  deathsByEnemyChamps: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  dodgeSkillShotsSmallWindow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  doubleAces: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  dragonTakedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  legendaryItemUsed: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  effectiveHealAndShielding: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  elderDragonKillsWithOpposingSoul: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  elderDragonMultikills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  enemyChampionImmobilizations: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  enemyJungleMonsterKills: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  epicMonsterKillsNearEnemyJungler: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  epicMonsterKillsWithin30SecondsOfSpawn: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  epicMonsterSteals: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  epicMonsterStolenWithoutSmite: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  firstTurretKilled: Schema.optionalKey(Schema.Number),
  firstTurretKilledTime: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  flawlessAces: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  fullTeamTakedown: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  gameLength: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  getTakedownsInAllLanesEarlyJungleAsLaner: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()),
  ),
  goldPerMinute: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  hadOpenNexus: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  immobilizeAndKillWithAlly: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  initialBuffCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  initialCrabCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  jungleCsBefore10Minutes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  junglerTakedownsNearDamagedEpicMonster: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  kda: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  killAfterHiddenWithAlly: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killedChampTookFullTeamDamageSurvived: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killingSprees: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killParticipation: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  killsNearEnemyTurret: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killsOnOtherLanesEarlyJungleAsLaner: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killsOnRecentlyHealedByAramPack: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killsUnderOwnTurret: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killsWithHelpFromEpicMonster: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  knockEnemyIntoTeamAndKill: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  kTurretsDestroyedBeforePlatesFall: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  landSkillShotsEarlyGame: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  laneMinionsFirst10Minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  lostAnInhibitor: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  maxKillDeficit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  mejaisFullStackInTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  moreEnemyJungleThanOpponent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  multiKillOneSpell: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
    }),
  ),
  multikills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  multikillsAfterAggressiveFlash: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  multiTurretRiftHeraldCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  outerTurretExecutesBefore10Minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  outnumberedKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  outnumberedNexusKill: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  perfectDragonSoulsTaken: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  perfectGame: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pickKillWithAlly: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  poroExplosions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  quickCleanse: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  quickFirstTurret: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  quickSoloKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  riftHeraldTakedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  saveAllyFromDeath: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  scuttleCrabKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  shortestTimeToAceFromFirstTakedown: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  skillshotsDodged: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  skillshotsHit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  snowballsHit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  soloBaronKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SWARM_DefeatAatrox: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SWARM_DefeatBriar: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SWARM_DefeatMiniBosses: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SWARM_EvolveWeapon: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SWARM_Have3Passives: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SWARM_KillEnemy: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SWARM_PickupGold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  SWARM_ReachLevel50: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SWARM_Survive15Min: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SWARM_WinWith5EvolvedWeapons: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  soloKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  stealthWardsPlaced: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  survivedSingleDigitHpCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  survivedThreeImmobilizesInFight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  takedownOnFirstTurret: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  takedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  takedownsAfterGainingLevelAdvantage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  takedownsBeforeJungleMinionSpawn: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  takedownsFirstXMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  takedownsInAlcove: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  takedownsInEnemyFountain: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  teamBaronKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  teamDamagePercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  teamElderDragonKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  teamRiftHeraldKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  tookLargeDamageSurvived: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  turretPlatesTaken: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  turretsTakenWithRiftHerald: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Any player who damages a tower that is destroyed within 30 seconds of a Rift Herald charge will receive credit. A player who does not damage the tower will not receive credit.',
    }),
  ),
  turretTakedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  twentyMinionsIn3SecondsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  twoWardsOneSweeperCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  unseenRecalls: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  visionScorePerMinute: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  wardsGuarded: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  wardTakedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  wardTakedownsBefore20M: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  HealFromMapSources: Schema.optionalKey(Schema.Number),
}).annotate({ description: 'Challenges DTO' })

export type MatchV5ChallengesDto = Schema.Schema.Type<typeof MatchV5ChallengesDtoSchema>

export const MatchV5MissionsDtoSchema = Schema.Struct({
  playerScore0: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore5: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore6: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore7: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore8: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore9: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore10: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore11: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
}).annotate({ description: 'Missions DTO' })

export type MatchV5MissionsDto = Schema.Schema.Type<typeof MatchV5MissionsDtoSchema>

export const MatchV5PerkStatsDtoSchema = Schema.Struct({
  defense: Schema.Number.check(Schema.isInt32()),
  flex: Schema.Number.check(Schema.isInt32()),
  offense: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5PerkStatsDto = Schema.Schema.Type<typeof MatchV5PerkStatsDtoSchema>

export const MatchV5PerkStyleSelectionDtoSchema = Schema.Struct({
  perk: Schema.Number.check(Schema.isInt32()),
  var1: Schema.Number.check(Schema.isInt32()),
  var2: Schema.Number.check(Schema.isInt32()),
  var3: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5PerkStyleSelectionDto = Schema.Schema.Type<
  typeof MatchV5PerkStyleSelectionDtoSchema
>

export const MatchV5PerkStyleDtoSchema = Schema.Struct({
  description: Schema.String,
  selections: Schema.Array(MatchV5PerkStyleSelectionDtoSchema),
  style: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5PerkStyleDto = Schema.Schema.Type<typeof MatchV5PerkStyleDtoSchema>

export const MatchV5PerksDtoSchema = Schema.Struct({
  statPerks: MatchV5PerkStatsDtoSchema,
  styles: Schema.Array(MatchV5PerkStyleDtoSchema),
})

export type MatchV5PerksDto = Schema.Schema.Type<typeof MatchV5PerksDtoSchema>

export const MatchV5ParticipantPlayerBehaviorDtoSchema = Schema.Struct({
  PlayerBehavior_IsHeroInCombat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type MatchV5ParticipantPlayerBehaviorDto = Schema.Schema.Type<
  typeof MatchV5ParticipantPlayerBehaviorDtoSchema
>

export const MatchV5ParticipantDtoSchema = Schema.Struct({
  allInPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Yellow crossed swords' }),
  ),
  assistMePings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Green flag' }),
  ),
  assists: Schema.Number.check(Schema.isInt32()),
  baronKills: Schema.Number.check(Schema.isInt32()),
  bountyLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  champExperience: Schema.Number.check(Schema.isInt32()),
  champLevel: Schema.Number.check(Schema.isInt32()),
  championId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Prior to patch 11.4, on Feb 18th, 2021, this field returned invalid championIds. We recommend determining the champion based on the championName field for matches played prior to patch 11.4.',
  }),
  championName: Schema.String,
  commandPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Blue generic ping (ALT+click)',
    }),
  ),
  championTransform: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      "This field is currently only utilized for Kayn's transformations. (Legal values: 0 - None, 1 - Slayer, 2 - Assassin)",
  }),
  consumablesPurchased: Schema.Number.check(Schema.isInt32()),
  challenges: Schema.optionalKey(MatchV5ChallengesDtoSchema),
  damageDealtToBuildings: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  damageDealtToObjectives: Schema.Number.check(Schema.isInt32()),
  damageDealtToTurrets: Schema.Number.check(Schema.isInt32()),
  damageSelfMitigated: Schema.Number.check(Schema.isInt32()),
  deaths: Schema.Number.check(Schema.isInt32()),
  detectorWardsPlaced: Schema.Number.check(Schema.isInt32()),
  doubleKills: Schema.Number.check(Schema.isInt32()),
  dragonKills: Schema.Number.check(Schema.isInt32()),
  eligibleForProgression: Schema.optionalKey(Schema.Boolean),
  enemyMissingPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Yellow questionmark' }),
  ),
  enemyVisionPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Red eyeball' }),
  ),
  firstBloodAssist: Schema.Boolean,
  firstBloodKill: Schema.Boolean,
  firstTowerAssist: Schema.Boolean,
  firstTowerKill: Schema.Boolean,
  gameEndedInEarlySurrender: Schema.Boolean.annotate({
    description:
      "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
  }),
  gameEndedInSurrender: Schema.Boolean,
  holdPings: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  getBackPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Yellow circle with horizontal line',
    }),
  ),
  goldEarned: Schema.Number.check(Schema.isInt32()),
  goldSpent: Schema.Number.check(Schema.isInt32()),
  individualPosition: Schema.String.annotate({
    description:
      'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
  }),
  inhibitorKills: Schema.Number.check(Schema.isInt32()),
  inhibitorTakedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  inhibitorsLost: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  item0: Schema.Number.check(Schema.isInt32()),
  item1: Schema.Number.check(Schema.isInt32()),
  item2: Schema.Number.check(Schema.isInt32()),
  item3: Schema.Number.check(Schema.isInt32()),
  item4: Schema.Number.check(Schema.isInt32()),
  item5: Schema.Number.check(Schema.isInt32()),
  item6: Schema.Number.check(Schema.isInt32()),
  itemsPurchased: Schema.Number.check(Schema.isInt32()),
  killingSprees: Schema.Number.check(Schema.isInt32()),
  kills: Schema.Number.check(Schema.isInt32()),
  lane: Schema.String,
  largestCriticalStrike: Schema.Number.check(Schema.isInt32()),
  largestKillingSpree: Schema.Number.check(Schema.isInt32()),
  largestMultiKill: Schema.Number.check(Schema.isInt32()),
  longestTimeSpentLiving: Schema.Number.check(Schema.isInt32()),
  magicDamageDealt: Schema.Number.check(Schema.isInt32()),
  magicDamageDealtToChampions: Schema.Number.check(Schema.isInt32()),
  magicDamageTaken: Schema.Number.check(Schema.isInt32()),
  missions: Schema.optionalKey(MatchV5MissionsDtoSchema),
  neutralMinionsKilled: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'neutralMinionsKilled = mNeutralMinionsKilled, which is incremented on kills of kPet and kJungleMonster',
  }),
  needVisionPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Green ward' }),
  ),
  nexusKills: Schema.Number.check(Schema.isInt32()),
  nexusTakedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  nexusLost: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  objectivesStolen: Schema.Number.check(Schema.isInt32()),
  objectivesStolenAssists: Schema.Number.check(Schema.isInt32()),
  onMyWayPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Blue arrow pointing at ground',
    }),
  ),
  participantId: Schema.Number.check(Schema.isInt32()),
  playerScore0: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore5: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore6: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore7: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore8: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore9: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore10: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  playerScore11: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  pentaKills: Schema.Number.check(Schema.isInt32()),
  perks: MatchV5PerksDtoSchema,
  physicalDamageDealt: Schema.Number.check(Schema.isInt32()),
  physicalDamageDealtToChampions: Schema.Number.check(Schema.isInt32()),
  physicalDamageTaken: Schema.Number.check(Schema.isInt32()),
  placement: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  playerAugment1: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  playerAugment2: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  playerAugment3: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  playerAugment4: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  playerSubteamId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pushPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Green minion' }),
  ),
  profileIcon: Schema.Number.check(Schema.isInt32()),
  puuid: Schema.String,
  quadraKills: Schema.Number.check(Schema.isInt32()),
  riotIdGameName: Schema.optionalKey(Schema.String),
  riotIdTagline: Schema.optionalKey(Schema.String),
  role: Schema.String,
  sightWardsBoughtInGame: Schema.Number.check(Schema.isInt32()),
  spell1Casts: Schema.Number.check(Schema.isInt32()),
  spell2Casts: Schema.Number.check(Schema.isInt32()),
  spell3Casts: Schema.Number.check(Schema.isInt32()),
  spell4Casts: Schema.Number.check(Schema.isInt32()),
  subteamPlacement: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  summoner1Casts: Schema.Number.check(Schema.isInt32()),
  summoner1Id: Schema.Number.check(Schema.isInt32()),
  summoner2Casts: Schema.Number.check(Schema.isInt32()),
  summoner2Id: Schema.Number.check(Schema.isInt32()),
  summonerId: Schema.String,
  summonerLevel: Schema.Number.check(Schema.isInt32()),
  summonerName: Schema.String,
  teamEarlySurrendered: Schema.Boolean,
  teamId: Schema.Number.check(Schema.isInt32()),
  teamPosition: Schema.String.annotate({
    description:
      'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
  }),
  timeCCingOthers: Schema.Number.check(Schema.isInt32()),
  timePlayed: Schema.Number.check(Schema.isInt32()),
  totalAllyJungleMinionsKilled: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalDamageDealt: Schema.Number.check(Schema.isInt32()),
  totalDamageDealtToChampions: Schema.Number.check(Schema.isInt32()),
  totalDamageShieldedOnTeammates: Schema.Number.check(Schema.isInt32()),
  totalDamageTaken: Schema.Number.check(Schema.isInt32()),
  totalEnemyJungleMinionsKilled: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalHeal: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHeal is incremented by the amount of health received. This includes healing enemies, jungle monsters, yourself, etc',
  }),
  totalHealsOnTeammates: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHealsOnTeammates is incremented by the amount of health received.  This is post modified, so if you heal someone missing 5 health for 100 you will get +5 totalHealsOnTeammates',
  }),
  totalMinionsKilled: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'totalMillionsKilled = mMinionsKilled, which is only incremented on kills of kTeamMinion, kMeleeLaneMinion, kSuperLaneMinion, kRangedLaneMinion and kSiegeLaneMinion',
  }),
  totalTimeCCDealt: Schema.Number.check(Schema.isInt32()),
  totalTimeSpentDead: Schema.Number.check(Schema.isInt32()),
  totalUnitsHealed: Schema.Number.check(Schema.isInt32()),
  tripleKills: Schema.Number.check(Schema.isInt32()),
  trueDamageDealt: Schema.Number.check(Schema.isInt32()),
  trueDamageDealtToChampions: Schema.Number.check(Schema.isInt32()),
  trueDamageTaken: Schema.Number.check(Schema.isInt32()),
  turretKills: Schema.Number.check(Schema.isInt32()),
  turretTakedowns: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  turretsLost: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  unrealKills: Schema.Number.check(Schema.isInt32()),
  visionScore: Schema.Number.check(Schema.isInt32()),
  visionClearedPings: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  visionWardsBoughtInGame: Schema.Number.check(Schema.isInt32()),
  wardsKilled: Schema.Number.check(Schema.isInt32()),
  wardsPlaced: Schema.Number.check(Schema.isInt32()),
  win: Schema.Boolean,
  baitPings: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  dangerPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'https://github.com/RiotGames/developer-relations/issues/870',
    }),
  ),
  basicPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'https://github.com/RiotGames/developer-relations/issues/814',
    }),
  ),
  playerAugment5: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  playerAugment6: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  riotIdName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated, use `riotIdGameName`. This field name was briefly used instead of `riotIdGameName`, prior to patch 14.5.',
    }),
  ),
  retreatPings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'https://github.com/RiotGames/developer-relations/issues/814',
    }),
  ),
  championSkinId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  damageDealtToEpicMonsters: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  roleBoundItem: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerBehavior: Schema.optionalKey(
    MatchV5ParticipantPlayerBehaviorDtoSchema.annotate({
      description:
        'https://github.com/RiotGames/developer-relations/issues/754#issuecomment-3940157820',
    }),
  ),
  causedGameEndFromIGNBSurrender: Schema.optionalKey(Schema.Boolean),
  gameEndedInIGNBSurrender: Schema.optionalKey(Schema.Boolean),
  positionAssignedByMatchmaking: Schema.optionalKey(Schema.String),
  selectedRolePreferences: Schema.optionalKey(Schema.String),
  teamIGNBSurrendered: Schema.optionalKey(Schema.Boolean),
  wasPremadeWithIGNBGameEndCauser: Schema.optionalKey(Schema.Boolean),
  wasPremadeWithSevereTransgressor: Schema.optionalKey(Schema.Boolean),
  wasSevereTransgressor: Schema.optionalKey(Schema.Boolean),
})

export type MatchV5ParticipantDto = Schema.Schema.Type<typeof MatchV5ParticipantDtoSchema>

export const MatchV5BanDtoSchema = Schema.Struct({
  championId: Schema.Number.check(Schema.isInt32()),
  pickTurn: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5BanDto = Schema.Schema.Type<typeof MatchV5BanDtoSchema>

export const MatchV5ObjectiveDtoSchema = Schema.Struct({
  first: Schema.Boolean,
  kills: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5ObjectiveDto = Schema.Schema.Type<typeof MatchV5ObjectiveDtoSchema>

export const MatchV5ObjectivesDtoSchema = Schema.Struct({
  baron: MatchV5ObjectiveDtoSchema,
  champion: MatchV5ObjectiveDtoSchema,
  dragon: MatchV5ObjectiveDtoSchema,
  horde: Schema.optionalKey(MatchV5ObjectiveDtoSchema),
  inhibitor: MatchV5ObjectiveDtoSchema,
  riftHerald: MatchV5ObjectiveDtoSchema,
  tower: MatchV5ObjectiveDtoSchema,
  atakhan: Schema.optionalKey(MatchV5ObjectiveDtoSchema),
})

export type MatchV5ObjectivesDto = Schema.Schema.Type<typeof MatchV5ObjectivesDtoSchema>

export const MatchV5FeatDtoSchema = Schema.Struct({
  featState: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type MatchV5FeatDto = Schema.Schema.Type<typeof MatchV5FeatDtoSchema>

export const MatchV5FeatsDtoSchema = Schema.Struct({
  EPIC_MONSTER_KILL: Schema.optionalKey(MatchV5FeatDtoSchema),
  FIRST_BLOOD: Schema.optionalKey(MatchV5FeatDtoSchema),
  FIRST_TURRET: Schema.optionalKey(MatchV5FeatDtoSchema),
})

export type MatchV5FeatsDto = Schema.Schema.Type<typeof MatchV5FeatsDtoSchema>

export const MatchV5TeamDtoSchema = Schema.Struct({
  bans: Schema.Array(MatchV5BanDtoSchema),
  objectives: MatchV5ObjectivesDtoSchema,
  teamId: Schema.Number.check(Schema.isInt32()),
  win: Schema.Boolean,
  feats: Schema.optionalKey(MatchV5FeatsDtoSchema),
})

export type MatchV5TeamDto = Schema.Schema.Type<typeof MatchV5TeamDtoSchema>

export const MatchV5InfoDtoSchema = Schema.Struct({
  endOfGameResult: Schema.optionalKey(
    Schema.String.annotate({ description: 'Refer to indicate if the game ended in termination.' }),
  ),
  gameCreation: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Unix timestamp for when the game is created on the game server (i.e., the loading screen).',
    }),
  gameDuration: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        "Prior to patch 11.20, this field returns the game length in milliseconds calculated from gameEndTimestamp - gameStartTimestamp. Post patch 11.20, this field returns the max timePlayed of any participant in the game in seconds, which makes the behavior of this field consistent with that of match-v4. The best way to handling the change in this field is to treat the value as milliseconds if the gameEndTimestamp field isn't in the response and to treat the value as seconds if gameEndTimestamp is in the response.",
    }),
  gameEndTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unix timestamp for when match ends on the game server. This timestamp can occasionally be significantly longer than when the match "ends". The most reliable way of determining the timestamp for the end of the match would be to add the max time played of any participant to the gameStartTimestamp. This field was added to match-v5 in patch 11.20 on Oct 5th, 2021.',
      }),
  ),
  gameId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  gameMode: Schema.String.annotate({ description: 'Refer to the Game Constants documentation.' }),
  gameName: Schema.String,
  gameStartTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp for when match starts on the game server.' }),
  gameType: Schema.String,
  gameVersion: Schema.String.annotate({
    description: 'The first two parts can be used to determine the patch a game was played on.',
  }),
  mapId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Refer to the Game Constants documentation.',
  }),
  participants: Schema.Array(MatchV5ParticipantDtoSchema),
  platformId: Schema.String.annotate({ description: 'Platform where the match was played.' }),
  queueId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Refer to the Game Constants documentation.',
  }),
  teams: Schema.Array(MatchV5TeamDtoSchema),
  tournamentCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Tournament code used to generate the match. This field was added to match-v5 in patch 11.13 on June 23rd, 2021.',
    }),
  ),
  gameModeMutators: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type MatchV5InfoDto = Schema.Schema.Type<typeof MatchV5InfoDtoSchema>

export const MatchV5MatchDtoSchema = Schema.Struct({
  metadata: MatchV5MetadataDtoSchema.annotate({ description: 'Match metadata.' }),
  info: MatchV5InfoDtoSchema.annotate({ description: 'Match info.' }),
})

export type MatchV5MatchDto = Schema.Schema.Type<typeof MatchV5MatchDtoSchema>

export const MatchV5MetadataTimeLineDtoSchema = Schema.Struct({
  dataVersion: Schema.String.annotate({ description: 'Match data version.' }),
  matchId: Schema.String.annotate({ description: 'Match id.' }),
  participants: Schema.Array(Schema.String).annotate({
    description: 'A list of participant PUUIDs.',
  }),
})

export type MatchV5MetadataTimeLineDto = Schema.Schema.Type<typeof MatchV5MetadataTimeLineDtoSchema>

export const MatchV5ParticipantTimeLineDtoSchema = Schema.Struct({
  participantId: Schema.Number.check(Schema.isInt32()),
  puuid: Schema.String,
})

export type MatchV5ParticipantTimeLineDto = Schema.Schema.Type<
  typeof MatchV5ParticipantTimeLineDtoSchema
>

export const MatchV5PositionDtoSchema = Schema.Struct({
  x: Schema.Number.check(Schema.isInt32()),
  y: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5PositionDto = Schema.Schema.Type<typeof MatchV5PositionDtoSchema>

export const MatchV5MatchTimelineVictimDamageSchema = Schema.Struct({
  basic: Schema.Boolean,
  magicDamage: Schema.Number.check(Schema.isInt32()),
  name: Schema.String,
  participantId: Schema.Number.check(Schema.isInt32()),
  physicalDamage: Schema.Number.check(Schema.isInt32()),
  spellName: Schema.String,
  spellSlot: Schema.Number.check(Schema.isInt32()),
  trueDamage: Schema.Number.check(Schema.isInt32()),
  type: Schema.String,
})

export type MatchV5MatchTimelineVictimDamage = Schema.Schema.Type<
  typeof MatchV5MatchTimelineVictimDamageSchema
>

export const MatchV5EventsTimeLineDtoSchema = Schema.Struct({
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  realTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: Schema.String,
  itemId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  participantId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  levelUpType: Schema.optionalKey(Schema.String),
  skillSlot: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  creatorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  wardType: Schema.optionalKey(Schema.String),
  level: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  assistingParticipantIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  bounty: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killStreakLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  position: Schema.optionalKey(MatchV5PositionDtoSchema),
  victimDamageDealt: Schema.optionalKey(Schema.Array(MatchV5MatchTimelineVictimDamageSchema)),
  victimDamageReceived: Schema.optionalKey(Schema.Array(MatchV5MatchTimelineVictimDamageSchema)),
  victimId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killType: Schema.optionalKey(Schema.String),
  laneType: Schema.optionalKey(Schema.String),
  teamId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  multiKillLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  killerTeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  monsterType: Schema.optionalKey(Schema.String),
  monsterSubType: Schema.optionalKey(Schema.String),
  buildingType: Schema.optionalKey(Schema.String),
  towerType: Schema.optionalKey(Schema.String),
  afterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  beforeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  goldGain: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  gameId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  winningTeam: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  transformType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  shutdownBounty: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  actualStartTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  featType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  featValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  victimTeamfightDamageDealt: Schema.optionalKey(
    Schema.Array(MatchV5MatchTimelineVictimDamageSchema),
  ),
  victimTeamfightDamageReceived: Schema.optionalKey(
    Schema.Array(MatchV5MatchTimelineVictimDamageSchema),
  ),
})

export type MatchV5EventsTimeLineDto = Schema.Schema.Type<typeof MatchV5EventsTimeLineDtoSchema>

export const MatchV5ChampionStatsDtoSchema = Schema.Struct({
  abilityHaste: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  abilityPower: Schema.Number.check(Schema.isInt32()),
  armor: Schema.Number.check(Schema.isInt32()),
  armorPen: Schema.Number.check(Schema.isInt32()),
  armorPenPercent: Schema.Number.check(Schema.isInt32()),
  attackDamage: Schema.Number.check(Schema.isInt32()),
  attackSpeed: Schema.Number.check(Schema.isInt32()),
  bonusArmorPenPercent: Schema.Number.check(Schema.isInt32()),
  bonusMagicPenPercent: Schema.Number.check(Schema.isInt32()),
  ccReduction: Schema.Number.check(Schema.isInt32()),
  cooldownReduction: Schema.Number.check(Schema.isInt32()),
  health: Schema.Number.check(Schema.isInt32()),
  healthMax: Schema.Number.check(Schema.isInt32()),
  healthRegen: Schema.Number.check(Schema.isInt32()),
  lifesteal: Schema.Number.check(Schema.isInt32()),
  magicPen: Schema.Number.check(Schema.isInt32()),
  magicPenPercent: Schema.Number.check(Schema.isInt32()),
  magicResist: Schema.Number.check(Schema.isInt32()),
  movementSpeed: Schema.Number.check(Schema.isInt32()),
  omnivamp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  physicalVamp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  power: Schema.Number.check(Schema.isInt32()),
  powerMax: Schema.Number.check(Schema.isInt32()),
  powerRegen: Schema.Number.check(Schema.isInt32()),
  spellVamp: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5ChampionStatsDto = Schema.Schema.Type<typeof MatchV5ChampionStatsDtoSchema>

export const MatchV5DamageStatsDtoSchema = Schema.Struct({
  magicDamageDone: Schema.Number.check(Schema.isInt32()),
  magicDamageDoneToChampions: Schema.Number.check(Schema.isInt32()),
  magicDamageTaken: Schema.Number.check(Schema.isInt32()),
  physicalDamageDone: Schema.Number.check(Schema.isInt32()),
  physicalDamageDoneToChampions: Schema.Number.check(Schema.isInt32()),
  physicalDamageTaken: Schema.Number.check(Schema.isInt32()),
  totalDamageDone: Schema.Number.check(Schema.isInt32()),
  totalDamageDoneToChampions: Schema.Number.check(Schema.isInt32()),
  totalDamageTaken: Schema.Number.check(Schema.isInt32()),
  trueDamageDone: Schema.Number.check(Schema.isInt32()),
  trueDamageDoneToChampions: Schema.Number.check(Schema.isInt32()),
  trueDamageTaken: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5DamageStatsDto = Schema.Schema.Type<typeof MatchV5DamageStatsDtoSchema>

export const MatchV5ParticipantFrameDtoSchema = Schema.Struct({
  championStats: MatchV5ChampionStatsDtoSchema,
  currentGold: Schema.Number.check(Schema.isInt32()),
  damageStats: MatchV5DamageStatsDtoSchema,
  goldPerSecond: Schema.Number.check(Schema.isInt32()),
  jungleMinionsKilled: Schema.Number.check(Schema.isInt32()),
  level: Schema.Number.check(Schema.isInt32()),
  minionsKilled: Schema.Number.check(Schema.isInt32()),
  participantId: Schema.Number.check(Schema.isInt32()),
  position: MatchV5PositionDtoSchema,
  timeEnemySpentControlled: Schema.Number.check(Schema.isInt32()),
  totalGold: Schema.Number.check(Schema.isInt32()),
  xp: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5ParticipantFrameDto = Schema.Schema.Type<typeof MatchV5ParticipantFrameDtoSchema>

export const MatchV5FramesTimeLineDtoSchema = Schema.Struct({
  events: Schema.Array(MatchV5EventsTimeLineDtoSchema),
  participantFrames: Schema.optionalKey(
    Schema.Record(Schema.String, MatchV5ParticipantFrameDtoSchema),
  ),
  timestamp: Schema.Number.check(Schema.isInt32()),
})

export type MatchV5FramesTimeLineDto = Schema.Schema.Type<typeof MatchV5FramesTimeLineDtoSchema>

export const MatchV5InfoTimeLineDtoSchema = Schema.Struct({
  endOfGameResult: Schema.optionalKey(
    Schema.String.annotate({ description: 'Refer to indicate if the game ended in termination.' }),
  ),
  frameInterval: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  gameId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  participants: Schema.optionalKey(Schema.Array(MatchV5ParticipantTimeLineDtoSchema)),
  frames: Schema.Array(MatchV5FramesTimeLineDtoSchema),
})

export type MatchV5InfoTimeLineDto = Schema.Schema.Type<typeof MatchV5InfoTimeLineDtoSchema>

export const MatchV5TimelineDtoSchema = Schema.Struct({
  metadata: MatchV5MetadataTimeLineDtoSchema.annotate({ description: 'Match metadata.' }),
  info: MatchV5InfoTimeLineDtoSchema.annotate({ description: 'Match info.' }),
})

export type MatchV5TimelineDto = Schema.Schema.Type<typeof MatchV5TimelineDtoSchema>

export const MatchV5ParticipantFramesDtoSchema = Schema.Struct({
  '1-9': MatchV5ParticipantFrameDtoSchema.annotate({
    description: 'Key value mapping for each participant',
  }),
})

export type MatchV5ParticipantFramesDto = Schema.Schema.Type<
  typeof MatchV5ParticipantFramesDtoSchema
>

export const RiftboundContentV1CardStatsDTOSchema = Schema.Struct({
  energy: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  might: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  cost: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  power: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type RiftboundContentV1CardStatsDTO = Schema.Schema.Type<
  typeof RiftboundContentV1CardStatsDTOSchema
>

export const RiftboundContentV1CardArtDTOSchema = Schema.Struct({
  thumbnailURL: Schema.String,
  fullURL: Schema.String,
  artist: Schema.String,
})

export type RiftboundContentV1CardArtDTO = Schema.Schema.Type<
  typeof RiftboundContentV1CardArtDTOSchema
>

export const RiftboundContentV1CardDTOSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Card ID' }),
  collectorNumber: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  set: Schema.String,
  name: Schema.String.annotate({ description: 'Card Name' }),
  description: Schema.String,
  type: Schema.String.annotate({ description: 'Card Type' }),
  rarity: Schema.String,
  faction: Schema.String,
  stats: RiftboundContentV1CardStatsDTOSchema,
  art: RiftboundContentV1CardArtDTOSchema,
  flavorText: Schema.String,
  tags: Schema.Array(Schema.String),
  subtitle: Schema.String,
  effect: Schema.String.annotate({ description: 'Optional field' }),
})

export type RiftboundContentV1CardDTO = Schema.Schema.Type<typeof RiftboundContentV1CardDTOSchema>

export const RiftboundContentV1SetDTOSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Set ID' }),
  name: Schema.String.annotate({ description: 'Set Name' }),
  cards: Schema.Array(RiftboundContentV1CardDTOSchema),
})

export type RiftboundContentV1SetDTO = Schema.Schema.Type<typeof RiftboundContentV1SetDTOSchema>

export const RiftboundContentV1RiftboundContentDTOSchema = Schema.Struct({
  game: Schema.String.annotate({ description: 'Game Name' }),
  version: Schema.String.annotate({ description: 'Content version' }),
  lastUpdated: Schema.String.annotate({ description: 'ISO Timestamp of content last update' }),
  sets: Schema.Array(RiftboundContentV1SetDTOSchema),
})

export type RiftboundContentV1RiftboundContentDTO = Schema.Schema.Type<
  typeof RiftboundContentV1RiftboundContentDTOSchema
>

export const SpectatorTftV5BannedChampionSchema = Schema.Struct({
  pickTurn: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The turn during which the champion was banned',
  }),
  championId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the banned champion' }),
  teamId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the team that banned the champion' }),
})

export type SpectatorTftV5BannedChampion = Schema.Schema.Type<
  typeof SpectatorTftV5BannedChampionSchema
>

export const SpectatorTftV5ObserverSchema = Schema.Struct({
  encryptionKey: Schema.String.annotate({
    description: 'Key used to decrypt the spectator grid game data for playback',
  }),
})

export type SpectatorTftV5Observer = Schema.Schema.Type<typeof SpectatorTftV5ObserverSchema>

export const SpectatorTftV5PerksSchema = Schema.Struct({
  perkIds: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({ description: 'IDs of the perks/runes assigned.' }),
  perkStyle: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Primary runes path' }),
  perkSubStyle: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Secondary runes path' }),
})

export type SpectatorTftV5Perks = Schema.Schema.Type<typeof SpectatorTftV5PerksSchema>

export const SpectatorTftV5GameCustomizationObjectSchema = Schema.Struct({
  category: Schema.String.annotate({ description: 'Category identifier for Game Customization' }),
  content: Schema.String.annotate({ description: 'Game Customization content' }),
})

export type SpectatorTftV5GameCustomizationObject = Schema.Schema.Type<
  typeof SpectatorTftV5GameCustomizationObjectSchema
>

export const SpectatorTftV5CurrentGameParticipantSchema = Schema.Struct({
  championId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the champion played by this participant' }),
  perks: Schema.optionalKey(
    SpectatorTftV5PerksSchema.annotate({ description: 'Perks/Runes Reforged Information' }),
  ),
  profileIconId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the profile icon used by this participant' }),
  teamId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: "The team ID of this participant, indicating the participant's team",
    }),
  puuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The encrypted puuid of this participant. null when the player is anonym.',
    }),
  ),
  spell1Id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the first summoner spell used by this participant' }),
  spell2Id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the second summoner spell used by this participant' }),
  gameCustomizationObjects: Schema.Array(SpectatorTftV5GameCustomizationObjectSchema).annotate({
    description: 'List of Game Customizations',
  }),
  riotId: Schema.optionalKey(Schema.String),
})

export type SpectatorTftV5CurrentGameParticipant = Schema.Schema.Type<
  typeof SpectatorTftV5CurrentGameParticipantSchema
>

export const SpectatorTftV5CurrentGameInfoSchema = Schema.Struct({
  gameId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the game' }),
  gameType: Schema.String.annotate({ description: 'The game type' }),
  gameStartTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The game start time represented in epoch milliseconds' }),
  mapId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the map' }),
  gameLength: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The amount of time in seconds that has passed since the game started',
    }),
  platformId: Schema.String.annotate({
    description: 'The ID of the platform on which the game is being played',
  }),
  gameMode: Schema.String.annotate({ description: 'The game mode' }),
  bannedChampions: Schema.Array(SpectatorTftV5BannedChampionSchema).annotate({
    description: 'Banned champion information',
  }),
  gameQueueConfigId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The queue type (queue types are documented on the Game Constants page)',
      }),
  ),
  observers: SpectatorTftV5ObserverSchema.annotate({ description: 'The observer information' }),
  participants: Schema.Array(SpectatorTftV5CurrentGameParticipantSchema).annotate({
    description: 'The participant information',
  }),
})

export type SpectatorTftV5CurrentGameInfo = Schema.Schema.Type<
  typeof SpectatorTftV5CurrentGameInfoSchema
>

export const SpectatorV5BannedChampionSchema = Schema.Struct({
  pickTurn: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The turn during which the champion was banned',
  }),
  championId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the banned champion' }),
  teamId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the team that banned the champion' }),
})

export type SpectatorV5BannedChampion = Schema.Schema.Type<typeof SpectatorV5BannedChampionSchema>

export const SpectatorV5ObserverSchema = Schema.Struct({
  encryptionKey: Schema.String.annotate({
    description: 'Key used to decrypt the spectator grid game data for playback',
  }),
})

export type SpectatorV5Observer = Schema.Schema.Type<typeof SpectatorV5ObserverSchema>

export const SpectatorV5PerksSchema = Schema.Struct({
  perkIds: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({ description: 'IDs of the perks/runes assigned.' }),
  perkStyle: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Primary runes path' }),
  perkSubStyle: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Secondary runes path' }),
})

export type SpectatorV5Perks = Schema.Schema.Type<typeof SpectatorV5PerksSchema>

export const SpectatorV5GameCustomizationObjectSchema = Schema.Struct({
  category: Schema.String.annotate({ description: 'Category identifier for Game Customization' }),
  content: Schema.String.annotate({ description: 'Game Customization content' }),
})

export type SpectatorV5GameCustomizationObject = Schema.Schema.Type<
  typeof SpectatorV5GameCustomizationObjectSchema
>

export const SpectatorV5CurrentGameParticipantSchema = Schema.Struct({
  championId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the champion played by this participant' }),
  perks: Schema.optionalKey(
    SpectatorV5PerksSchema.annotate({ description: 'Perks/Runes Reforged Information' }),
  ),
  profileIconId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the profile icon used by this participant' }),
  bot: Schema.Boolean.annotate({
    description: 'Flag indicating whether or not this participant is a bot',
  }),
  teamId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: "The team ID of this participant, indicating the participant's team",
    }),
  puuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The encrypted puuid of this participant. null when the player is anonym.',
    }),
  ),
  spell1Id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the first summoner spell used by this participant' }),
  spell2Id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the second summoner spell used by this participant' }),
  gameCustomizationObjects: Schema.Array(SpectatorV5GameCustomizationObjectSchema).annotate({
    description: 'List of Game Customizations',
  }),
  riotId: Schema.optionalKey(Schema.String),
})

export type SpectatorV5CurrentGameParticipant = Schema.Schema.Type<
  typeof SpectatorV5CurrentGameParticipantSchema
>

export const SpectatorV5CurrentGameInfoSchema = Schema.Struct({
  gameId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the game' }),
  gameType: Schema.String.annotate({ description: 'The game type' }),
  gameStartTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The game start time represented in epoch milliseconds' }),
  mapId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the map' }),
  gameLength: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The amount of time in seconds that has passed since the game started',
    }),
  platformId: Schema.String.annotate({
    description: 'The ID of the platform on which the game is being played',
  }),
  gameMode: Schema.String.annotate({ description: 'The game mode' }),
  bannedChampions: Schema.Array(SpectatorV5BannedChampionSchema).annotate({
    description: 'Banned champion information',
  }),
  gameQueueConfigId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The queue type (queue types are documented on the Game Constants page)',
      }),
  ),
  observers: SpectatorV5ObserverSchema.annotate({ description: 'The observer information' }),
  participants: Schema.Array(SpectatorV5CurrentGameParticipantSchema).annotate({
    description: 'The participant information',
  }),
})

export type SpectatorV5CurrentGameInfo = Schema.Schema.Type<typeof SpectatorV5CurrentGameInfoSchema>

export const SummonerV4SummonerDTOSchema = Schema.Struct({
  profileIconId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'ID of the summoner icon associated with the summoner.',
  }),
  revisionDate: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
    }),
  puuid: Schema.String.annotate({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
  summonerLevel: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Summoner level associated with the summoner.' }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
    }),
  ),
}).annotate({ description: 'represents a summoner' })

export type SummonerV4SummonerDTO = Schema.Schema.Type<typeof SummonerV4SummonerDTOSchema>

export const TftLeagueV1MiniSeriesDTOSchema = Schema.Struct({
  losses: Schema.Number.check(Schema.isInt32()),
  progress: Schema.String,
  target: Schema.Number.check(Schema.isInt32()),
  wins: Schema.Number.check(Schema.isInt32()),
})

export type TftLeagueV1MiniSeriesDTO = Schema.Schema.Type<typeof TftLeagueV1MiniSeriesDTOSchema>

export const TftLeagueV1LeagueEntryDTOSchema = Schema.Struct({
  puuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
    }),
  ),
  leagueId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
  ),
  queueType: Schema.String,
  ratedTier: Schema.optionalKey(
    Schema.Literals(['ORANGE', 'PURPLE', 'BLUE', 'GREEN', 'GRAY']).annotate({
      description:
        'Only included for the RANKED_TFT_TURBO queueType.\n             (Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)',
    }),
  ),
  ratedRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Only included for the RANKED_TFT_TURBO queueType.',
    }),
  ),
  tier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
  ),
  rank: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The player's division within a tier. Not included for the RANKED_TFT_TURBO queueType.",
    }),
  ),
  leaguePoints: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Not included for the RANKED_TFT_TURBO queueType.',
    }),
  ),
  wins: Schema.Number.check(Schema.isInt32()).annotate({ description: 'First placement.' }),
  losses: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Second through eighth placement.',
  }),
  hotStreak: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
  ),
  veteran: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
  ),
  freshBlood: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
  ),
  inactive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
  ),
  miniSeries: Schema.optionalKey(
    TftLeagueV1MiniSeriesDTOSchema.annotate({
      description: 'Not included for the RANKED_TFT_TURBO queueType.',
    }),
  ),
})

export type TftLeagueV1LeagueEntryDTO = Schema.Schema.Type<typeof TftLeagueV1LeagueEntryDTOSchema>

export const TftLeagueV1LeagueItemDTOSchema = Schema.Struct({
  freshBlood: Schema.Boolean,
  wins: Schema.Number.check(Schema.isInt32()).annotate({ description: 'First placement.' }),
  miniSeries: Schema.optionalKey(TftLeagueV1MiniSeriesDTOSchema),
  inactive: Schema.Boolean,
  veteran: Schema.Boolean,
  hotStreak: Schema.Boolean,
  rank: Schema.String,
  leaguePoints: Schema.Number.check(Schema.isInt32()),
  losses: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Second through eighth placement.',
  }),
  puuid: Schema.String.annotate({ description: "Player's encrypted puuid." }),
})

export type TftLeagueV1LeagueItemDTO = Schema.Schema.Type<typeof TftLeagueV1LeagueItemDTOSchema>

export const TftLeagueV1LeagueListDTOSchema = Schema.Struct({
  leagueId: Schema.optionalKey(Schema.String),
  entries: Schema.Array(TftLeagueV1LeagueItemDTOSchema),
  tier: Schema.String,
  name: Schema.optionalKey(Schema.String),
  queue: Schema.optionalKey(Schema.String),
})

export type TftLeagueV1LeagueListDTO = Schema.Schema.Type<typeof TftLeagueV1LeagueListDTOSchema>

export const TftLeagueV1TopRatedLadderEntryDtoSchema = Schema.Struct({
  puuid: Schema.String.annotate({ description: "Player's encrypted puuid." }),
  ratedTier: Schema.Literals(['ORANGE', 'PURPLE', 'BLUE', 'GREEN', 'GRAY']).annotate({
    description: '(Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)',
  }),
  ratedRating: Schema.Number.check(Schema.isInt32()),
  wins: Schema.Number.check(Schema.isInt32()).annotate({ description: 'First placement.' }),
  previousUpdateLadderPosition: Schema.Number.check(Schema.isInt32()),
})

export type TftLeagueV1TopRatedLadderEntryDto = Schema.Schema.Type<
  typeof TftLeagueV1TopRatedLadderEntryDtoSchema
>

export const TftMatchV1MetadataDtoSchema = Schema.Struct({
  data_version: Schema.String.annotate({ description: 'Match data version.' }),
  match_id: Schema.String.annotate({ description: 'Match id.' }),
  participants: Schema.Array(Schema.String).annotate({
    description: 'A list of participant PUUIDs.',
  }),
})

export type TftMatchV1MetadataDto = Schema.Schema.Type<typeof TftMatchV1MetadataDtoSchema>

export const TftMatchV1CompanionDtoSchema = Schema.Struct({
  content_ID: Schema.String,
  item_ID: Schema.Number.check(Schema.isInt32()),
  skin_ID: Schema.Number.check(Schema.isInt32()),
  species: Schema.String,
})

export type TftMatchV1CompanionDto = Schema.Schema.Type<typeof TftMatchV1CompanionDtoSchema>

export const TftMatchV1TraitDtoSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Trait name.' }),
  num_units: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of units with this trait.',
  }),
  style: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Current style for this trait. (0 = No style, 1 = Bronze, 2 = Silver, 3 = Gold, 4 = Chromatic)',
    }),
  ),
  tier_current: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Current active tier for the trait.',
  }),
  tier_total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total tiers for the trait.' }),
  ),
})

export type TftMatchV1TraitDto = Schema.Schema.Type<typeof TftMatchV1TraitDtoSchema>

export const TftMatchV1UnitDtoSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        "A list of the unit's items. Please refer to the Teamfight Tactics documentation for item ids.",
    }),
  ),
  character_id: Schema.String.annotate({
    description: 'This field was introduced in patch 9.22 with data_version 2.',
  }),
  itemNames: Schema.optionalKey(Schema.Array(Schema.String)),
  chosen: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If a unit is chosen as part of the Fates set mechanic, the chosen trait will be indicated by this field. Otherwise this field is excluded from the response.',
    }),
  ),
  name: Schema.String.annotate({ description: 'Unit name. This field is often left blank.' }),
  rarity: Schema.Number.check(Schema.isInt32()).annotate({
    description: "Unit rarity. This doesn't equate to the unit cost.",
  }),
  tier: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Unit tier.' }),
})

export type TftMatchV1UnitDto = Schema.Schema.Type<typeof TftMatchV1UnitDtoSchema>

export const TftMatchV1ParticipantMissionsDtoSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DamageDealt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DamageDealtToObjectives: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DamageDealtToTurrets: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DamageTaken: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DoubleKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  GoldEarned: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  GoldSpent: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  InhibitorsDestroyed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Kills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  LargestKillingSpree: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  LargestMultiKill: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MagicDamageDealt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MagicDamageDealtToChampions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  NeutralMinionsKilledTeamJungle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PhysicalDamageDealt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PhysicalDamageTaken: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore0: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore1: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore2: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore3: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore4: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore5: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore6: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore9: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore10: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PlayerScore11: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  QuadraKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Spell1Casts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Spell2Casts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Spell3Casts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Spell4Casts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SummonerSpell1Casts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TimeCCOthers: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TotalMinionsKilled: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TrueDamageDealtToChampions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UnrealKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  VisionScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  WardsKilled: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  KillingSprees: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MagicDamageTaken: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PentaKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PhysicalDamageDealtToChampions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TotalDamageDealtToChampions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TripleKills: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TrueDamageDealt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TrueDamageTaken: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TftMatchV1ParticipantMissionsDto = Schema.Schema.Type<
  typeof TftMatchV1ParticipantMissionsDtoSchema
>

export const TftMatchV1ParticipantDtoSchema = Schema.Struct({
  companion: TftMatchV1CompanionDtoSchema.annotate({ description: "Participant's companion." }),
  gold_left: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Gold left after participant was eliminated.',
  }),
  last_round: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The round the participant was eliminated in. Note: If the player was eliminated in stage 2-1 their last_round would be 5.',
  }),
  level: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Participant Little Legend level. Note: This is not the number of active units.',
  }),
  placement: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Participant placement upon elimination.',
  }),
  players_eliminated: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of players the participant eliminated.',
  }),
  puuid: Schema.String,
  riotIdGameName: Schema.optionalKey(Schema.String),
  riotIdTagline: Schema.optionalKey(Schema.String),
  time_eliminated: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'The number of seconds before the participant was eliminated.' }),
  total_damage_to_players: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Damage the participant dealt to other players.',
  }),
  traits: Schema.Array(TftMatchV1TraitDtoSchema).annotate({
    description: "A complete list of traits for the participant's active units.",
  }),
  units: Schema.Array(TftMatchV1UnitDtoSchema).annotate({
    description: 'A list of active units for the participant.',
  }),
  win: Schema.optionalKey(Schema.Boolean),
  augments: Schema.optionalKey(Schema.Array(Schema.String)),
  partner_group_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  missions: Schema.optionalKey(TftMatchV1ParticipantMissionsDtoSchema),
  skill_tree: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
  pve_score: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pve_wonrun: Schema.optionalKey(Schema.Boolean),
})

export type TftMatchV1ParticipantDto = Schema.Schema.Type<typeof TftMatchV1ParticipantDtoSchema>

export const TftMatchV1InfoDtoSchema = Schema.Struct({
  endOfGameResult: Schema.optionalKey(Schema.String),
  gameCreation: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  gameId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  game_datetime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unix timestamp.' }),
  game_length: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Game length in seconds.' }),
  game_version: Schema.String.annotate({ description: 'Game client version.' }),
  game_variation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated. Game variation key. Game variations documented in TFT static data.',
    }),
  ),
  mapId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  participants: Schema.Array(TftMatchV1ParticipantDtoSchema),
  queue_id: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Please refer to the League of Legends documentation.',
  }),
  queueId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Please refer to the League of Legends documentation.',
    }),
  ),
  tft_game_type: Schema.optionalKey(Schema.String),
  tft_set_core_name: Schema.optionalKey(Schema.String),
  tft_set_number: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Teamfight Tactics set number.',
  }),
})

export type TftMatchV1InfoDto = Schema.Schema.Type<typeof TftMatchV1InfoDtoSchema>

export const TftMatchV1MatchDtoSchema = Schema.Struct({
  metadata: TftMatchV1MetadataDtoSchema.annotate({ description: 'Match metadata.' }),
  info: TftMatchV1InfoDtoSchema.annotate({ description: 'Match info.' }),
})

export type TftMatchV1MatchDto = Schema.Schema.Type<typeof TftMatchV1MatchDtoSchema>

export const TftStatusV1ContentDtoSchema = Schema.Struct({
  locale: Schema.String,
  content: Schema.String,
})

export type TftStatusV1ContentDto = Schema.Schema.Type<typeof TftStatusV1ContentDtoSchema>

export const TftStatusV1UpdateDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  author: Schema.String,
  publish: Schema.Boolean,
  publish_locations: Schema.Array(Schema.Literals(['riotclient', 'riotstatus', 'game'])).annotate({
    description: '(Legal values: riotclient, riotstatus, game)',
  }),
  translations: Schema.Array(TftStatusV1ContentDtoSchema),
  created_at: Schema.String,
  updated_at: Schema.String,
})

export type TftStatusV1UpdateDto = Schema.Schema.Type<typeof TftStatusV1UpdateDtoSchema>

export const TftStatusV1StatusDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  maintenance_status: Schema.Literals(['scheduled', 'in_progress', 'complete']).annotate({
    description: '(Legal values:  scheduled,  in_progress,  complete)',
  }),
  incident_severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
    description: '(Legal values:  info,  warning,  critical)',
  }),
  titles: Schema.Array(TftStatusV1ContentDtoSchema),
  updates: Schema.Array(TftStatusV1UpdateDtoSchema),
  created_at: Schema.String,
  archive_at: Schema.String,
  updated_at: Schema.String,
  platforms: Schema.Array(
    Schema.Literals(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch']),
  ).annotate({ description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' }),
})

export type TftStatusV1StatusDto = Schema.Schema.Type<typeof TftStatusV1StatusDtoSchema>

export const TftStatusV1PlatformDataDtoSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  locales: Schema.Array(Schema.String),
  maintenances: Schema.Array(TftStatusV1StatusDtoSchema),
  incidents: Schema.Array(TftStatusV1StatusDtoSchema),
})

export type TftStatusV1PlatformDataDto = Schema.Schema.Type<typeof TftStatusV1PlatformDataDtoSchema>

export const TftSummonerV1SummonerDTOSchema = Schema.Struct({
  puuid: Schema.String.annotate({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
  profileIconId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'ID of the summoner icon associated with the summoner.',
  }),
  revisionDate: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
    }),
  summonerLevel: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Summoner level associated with the summoner.' }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
    }),
  ),
}).annotate({ description: 'represents a summoner' })

export type TftSummonerV1SummonerDTO = Schema.Schema.Type<typeof TftSummonerV1SummonerDTOSchema>

export const TournamentStubV5TournamentCodeParametersV5Schema = Schema.Struct({
  allowedParticipants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
    }),
  ),
  teamSize: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ).annotate({ description: 'The team size of the game. Valid values are 1-5.' }),
  pickType: Schema.Literals([
    'BLIND_PICK',
    'DRAFT_MODE',
    'ALL_RANDOM',
    'TOURNAMENT_DRAFT',
  ]).annotate({
    description:
      'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
  }),
  mapType: Schema.Literals(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC']).annotate({
    description:
      'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
  }),
  spectatorType: Schema.Literals(['NONE', 'LOBBYONLY', 'ALL']).annotate({
    description:
      'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
  }),
  enoughPlayers: Schema.Boolean.annotate({
    description: 'Checks if allowed participants are enough to make full teams.',
  }),
})

export type TournamentStubV5TournamentCodeParametersV5 = Schema.Schema.Type<
  typeof TournamentStubV5TournamentCodeParametersV5Schema
>

export const TournamentStubV5TournamentCodeV5DTOSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'The tournament code.' }),
  lobbyName: Schema.String.annotate({
    description: 'The lobby name for the tournament code game.',
  }),
  metaData: Schema.String.annotate({ description: 'The metadata for tournament code.' }),
  password: Schema.String.annotate({ description: 'The password for the tournament code game.' }),
  teamSize: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The team size for the tournament code game.',
  }),
  providerId: Schema.Number.check(Schema.isInt32()).annotate({ description: "The provider's ID." }),
  pickType: Schema.String.annotate({ description: 'The pick mode for tournament code game.' }),
  tournamentId: Schema.Number.check(Schema.isInt32()).annotate({
    description: "The tournament's ID.",
  }),
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: "The tournament code's ID." }),
  region: Schema.Literals([
    'BR',
    'EUNE',
    'EUW',
    'JP',
    'LAN',
    'LAS',
    'NA',
    'OCE',
    'PBE',
    'RU',
    'TR',
    'KR',
  ]).annotate({
    description:
      "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)",
  }),
  map: Schema.String.annotate({ description: 'The game map for the tournament code game' }),
  participants: Schema.Array(Schema.String).annotate({
    description: 'The puuids of the participants (Encrypted)',
  }),
})

export type TournamentStubV5TournamentCodeV5DTO = Schema.Schema.Type<
  typeof TournamentStubV5TournamentCodeV5DTOSchema
>

export const TournamentStubV5LobbyEventV5DTOSchema = Schema.Struct({
  timestamp: Schema.String.annotate({ description: 'Timestamp from the event' }),
  eventType: Schema.String.annotate({ description: 'The type of event that was triggered' }),
  puuid: Schema.String.annotate({ description: 'The puuid that triggered the event (Encrypted)' }),
})

export type TournamentStubV5LobbyEventV5DTO = Schema.Schema.Type<
  typeof TournamentStubV5LobbyEventV5DTOSchema
>

export const TournamentStubV5LobbyEventV5DTOWrapperSchema = Schema.Struct({
  eventList: Schema.Array(TournamentStubV5LobbyEventV5DTOSchema),
})

export type TournamentStubV5LobbyEventV5DTOWrapper = Schema.Schema.Type<
  typeof TournamentStubV5LobbyEventV5DTOWrapperSchema
>

export const TournamentStubV5ProviderRegistrationParametersV5Schema = Schema.Struct({
  region: Schema.Literals([
    'BR',
    'EUNE',
    'EUW',
    'JP',
    'LAN',
    'LAS',
    'NA',
    'OCE',
    'PBE',
    'RU',
    'TR',
    'KR',
  ]).annotate({
    description:
      'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)',
  }),
  url: Schema.String.annotate({
    description:
      "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
  }),
})

export type TournamentStubV5ProviderRegistrationParametersV5 = Schema.Schema.Type<
  typeof TournamentStubV5ProviderRegistrationParametersV5Schema
>

export const TournamentStubV5TournamentRegistrationParametersV5Schema = Schema.Struct({
  providerId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The provider ID to specify the regional registered provider data to associate this tournament.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The optional name of the tournament.' }),
  ),
})

export type TournamentStubV5TournamentRegistrationParametersV5 = Schema.Schema.Type<
  typeof TournamentStubV5TournamentRegistrationParametersV5Schema
>

export const TournamentV5TournamentCodeParametersV5Schema = Schema.Struct({
  allowedParticipants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
    }),
  ),
  teamSize: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ).annotate({ description: 'The team size of the game. Valid values are 1-5.' }),
  pickType: Schema.Literals([
    'BLIND_PICK',
    'DRAFT_MODE',
    'ALL_RANDOM',
    'TOURNAMENT_DRAFT',
  ]).annotate({
    description:
      'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
  }),
  mapType: Schema.Literals(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC']).annotate({
    description:
      'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
  }),
  spectatorType: Schema.Literals(['NONE', 'LOBBYONLY', 'ALL']).annotate({
    description:
      'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
  }),
  enoughPlayers: Schema.Boolean.annotate({
    description: 'Checks if allowed participants are enough to make full teams.',
  }),
})

export type TournamentV5TournamentCodeParametersV5 = Schema.Schema.Type<
  typeof TournamentV5TournamentCodeParametersV5Schema
>

export const TournamentV5TournamentCodeV5DTOSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: "The tournament code's ID." }),
  providerId: Schema.Number.check(Schema.isInt32()).annotate({ description: "The provider's ID." }),
  tournamentId: Schema.Number.check(Schema.isInt32()).annotate({
    description: "The tournament's ID.",
  }),
  code: Schema.String.annotate({ description: 'The tournament code.' }),
  region: Schema.Literals([
    'BR',
    'EUNE',
    'EUW',
    'JP',
    'LAN',
    'LAS',
    'NA',
    'OCE',
    'PBE',
    'RU',
    'TR',
    'KR',
    'PH',
    'SG',
    'TH',
    'TW',
    'VN',
  ]).annotate({
    description:
      "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)",
  }),
  map: Schema.String.annotate({ description: 'The game map for the tournament code game' }),
  teamSize: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The team size for the tournament code game.',
  }),
  spectators: Schema.String.annotate({
    description: 'The spectator mode for the tournament code game.',
  }),
  pickType: Schema.String.annotate({ description: 'The pick mode for tournament code game.' }),
  lobbyName: Schema.String.annotate({
    description: 'The lobby name for the tournament code game.',
  }),
  password: Schema.String.annotate({ description: 'The password for the tournament code game.' }),
  metaData: Schema.String.annotate({ description: 'The metadata for tournament code.' }),
  participants: Schema.Array(Schema.String).annotate({
    description: 'The puuids of the participants (Encrypted)',
  }),
})

export type TournamentV5TournamentCodeV5DTO = Schema.Schema.Type<
  typeof TournamentV5TournamentCodeV5DTOSchema
>

export const TournamentV5TournamentCodeUpdateParametersV5Schema = Schema.Struct({
  allowedParticipants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
    }),
  ),
  pickType: Schema.Literals([
    'BLIND_PICK',
    'DRAFT_MODE',
    'ALL_RANDOM',
    'TOURNAMENT_DRAFT',
  ]).annotate({
    description:
      'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
  }),
  mapType: Schema.Literals(['SUMMONERS_RIFT', 'HOWLING_ABYSS']).annotate({
    description: 'The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)',
  }),
  spectatorType: Schema.Literals(['NONE', 'LOBBYONLY', 'ALL']).annotate({
    description: 'The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
  }),
})

export type TournamentV5TournamentCodeUpdateParametersV5 = Schema.Schema.Type<
  typeof TournamentV5TournamentCodeUpdateParametersV5Schema
>

export const TournamentV5TournamentTeamV5Schema = Schema.Struct({
  puuid: Schema.String.annotate({ description: 'Player Unique UUID (Encrypted)' }),
})

export type TournamentV5TournamentTeamV5 = Schema.Schema.Type<
  typeof TournamentV5TournamentTeamV5Schema
>

export const TournamentV5TournamentGamesV5Schema = Schema.Struct({
  startTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  winningTeam: Schema.Array(TournamentV5TournamentTeamV5Schema),
  losingTeam: Schema.Array(TournamentV5TournamentTeamV5Schema),
  shortCode: Schema.String.annotate({ description: 'Tournament Code' }),
  metaData: Schema.optionalKey(
    Schema.String.annotate({ description: 'Metadata for the TournamentCode' }),
  ),
  gameId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  gameName: Schema.String,
  gameType: Schema.String,
  gameMap: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Game Map ID' }),
  gameMode: Schema.String,
  region: Schema.String.annotate({ description: 'Region of the game' }),
})

export type TournamentV5TournamentGamesV5 = Schema.Schema.Type<
  typeof TournamentV5TournamentGamesV5Schema
>

export const TournamentV5LobbyEventV5DTOSchema = Schema.Struct({
  timestamp: Schema.String.annotate({ description: 'Timestamp from the event' }),
  eventType: Schema.String.annotate({ description: 'The type of event that was triggered' }),
  puuid: Schema.String.annotate({ description: 'The puuid that triggered the event (Encrypted)' }),
})

export type TournamentV5LobbyEventV5DTO = Schema.Schema.Type<
  typeof TournamentV5LobbyEventV5DTOSchema
>

export const TournamentV5LobbyEventV5DTOWrapperSchema = Schema.Struct({
  eventList: Schema.Array(TournamentV5LobbyEventV5DTOSchema),
})

export type TournamentV5LobbyEventV5DTOWrapper = Schema.Schema.Type<
  typeof TournamentV5LobbyEventV5DTOWrapperSchema
>

export const TournamentV5ProviderRegistrationParametersV5Schema = Schema.Struct({
  region: Schema.Literals([
    'BR',
    'EUNE',
    'EUW',
    'JP',
    'LAN',
    'LAS',
    'NA',
    'OCE',
    'PBE',
    'RU',
    'TR',
    'KR',
    'PH',
    'SG',
    'TH',
    'TW',
    'VN',
  ]).annotate({
    description:
      'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)',
  }),
  url: Schema.String.annotate({
    description:
      "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
  }),
})

export type TournamentV5ProviderRegistrationParametersV5 = Schema.Schema.Type<
  typeof TournamentV5ProviderRegistrationParametersV5Schema
>

export const TournamentV5TournamentRegistrationParametersV5Schema = Schema.Struct({
  providerId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The provider ID to specify the regional registered provider data to associate this tournament.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The optional name of the tournament.' }),
  ),
})

export type TournamentV5TournamentRegistrationParametersV5 = Schema.Schema.Type<
  typeof TournamentV5TournamentRegistrationParametersV5Schema
>

export const ValConsoleMatchV1MatchInfoDtoSchema = Schema.Struct({
  matchId: Schema.String,
  mapId: Schema.String,
  gameLengthMillis: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  gameStartMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  provisioningFlowId: Schema.String,
  isCompleted: Schema.Boolean,
  customGameName: Schema.String,
  queueId: Schema.String,
  gameMode: Schema.String,
  isRanked: Schema.Boolean,
  seasonId: Schema.String,
})

export type ValConsoleMatchV1MatchInfoDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1MatchInfoDtoSchema
>

export const ValConsoleMatchV1AbilityCastsDtoSchema = Schema.Struct({
  grenadeCasts: Schema.Number.check(Schema.isInt32()),
  ability1Casts: Schema.Number.check(Schema.isInt32()),
  ability2Casts: Schema.Number.check(Schema.isInt32()),
  ultimateCasts: Schema.Number.check(Schema.isInt32()),
})

export type ValConsoleMatchV1AbilityCastsDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1AbilityCastsDtoSchema
>

export const ValConsoleMatchV1PlayerStatsDtoSchema = Schema.Struct({
  score: Schema.Number.check(Schema.isInt32()),
  roundsPlayed: Schema.Number.check(Schema.isInt32()),
  kills: Schema.Number.check(Schema.isInt32()),
  deaths: Schema.Number.check(Schema.isInt32()),
  assists: Schema.Number.check(Schema.isInt32()),
  playtimeMillis: Schema.Number.check(Schema.isInt32()),
  abilityCasts: Schema.optionalKey(ValConsoleMatchV1AbilityCastsDtoSchema),
})

export type ValConsoleMatchV1PlayerStatsDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1PlayerStatsDtoSchema
>

export const ValConsoleMatchV1PlayerDtoSchema = Schema.Struct({
  puuid: Schema.String,
  gameName: Schema.String,
  tagLine: Schema.String,
  teamId: Schema.String,
  partyId: Schema.String,
  characterId: Schema.optionalKey(Schema.String),
  stats: Schema.optionalKey(ValConsoleMatchV1PlayerStatsDtoSchema),
  competitiveTier: Schema.Number.check(Schema.isInt32()),
  playerCard: Schema.String,
  playerTitle: Schema.String,
})

export type ValConsoleMatchV1PlayerDto = Schema.Schema.Type<typeof ValConsoleMatchV1PlayerDtoSchema>

export const ValConsoleMatchV1CoachDtoSchema = Schema.Struct({
  puuid: Schema.String,
  teamId: Schema.String,
})

export type ValConsoleMatchV1CoachDto = Schema.Schema.Type<typeof ValConsoleMatchV1CoachDtoSchema>

export const ValConsoleMatchV1TeamDtoSchema = Schema.Struct({
  teamId: Schema.String.annotate({
    description:
      'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
  }),
  won: Schema.Boolean,
  roundsPlayed: Schema.Number.check(Schema.isInt32()),
  roundsWon: Schema.Number.check(Schema.isInt32()),
  numPoints: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Team points scored. Number of kills in deathmatch.',
  }),
})

export type ValConsoleMatchV1TeamDto = Schema.Schema.Type<typeof ValConsoleMatchV1TeamDtoSchema>

export const ValConsoleMatchV1LocationDtoSchema = Schema.Struct({
  x: Schema.Number.check(Schema.isInt32()),
  y: Schema.Number.check(Schema.isInt32()),
})

export type ValConsoleMatchV1LocationDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1LocationDtoSchema
>

export const ValConsoleMatchV1PlayerLocationsDtoSchema = Schema.Struct({
  puuid: Schema.String,
  viewRadians: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  location: ValConsoleMatchV1LocationDtoSchema,
})

export type ValConsoleMatchV1PlayerLocationsDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1PlayerLocationsDtoSchema
>

export const ValConsoleMatchV1FinishingDamageDtoSchema = Schema.Struct({
  damageType: Schema.String,
  damageItem: Schema.String,
  isSecondaryFireMode: Schema.Boolean,
})

export type ValConsoleMatchV1FinishingDamageDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1FinishingDamageDtoSchema
>

export const ValConsoleMatchV1KillDtoSchema = Schema.Struct({
  timeSinceGameStartMillis: Schema.Number.check(Schema.isInt32()),
  timeSinceRoundStartMillis: Schema.Number.check(Schema.isInt32()),
  killer: Schema.String.annotate({ description: 'PUUID' }),
  victim: Schema.String.annotate({ description: 'PUUID' }),
  victimLocation: ValConsoleMatchV1LocationDtoSchema,
  assistants: Schema.Array(Schema.String).annotate({ description: 'List of PUUIDs' }),
  playerLocations: Schema.Array(ValConsoleMatchV1PlayerLocationsDtoSchema),
  finishingDamage: ValConsoleMatchV1FinishingDamageDtoSchema,
})

export type ValConsoleMatchV1KillDto = Schema.Schema.Type<typeof ValConsoleMatchV1KillDtoSchema>

export const ValConsoleMatchV1DamageDtoSchema = Schema.Struct({
  receiver: Schema.String.annotate({ description: 'PUUID' }),
  damage: Schema.Number.check(Schema.isInt32()),
  legshots: Schema.Number.check(Schema.isInt32()),
  bodyshots: Schema.Number.check(Schema.isInt32()),
  headshots: Schema.Number.check(Schema.isInt32()),
})

export type ValConsoleMatchV1DamageDto = Schema.Schema.Type<typeof ValConsoleMatchV1DamageDtoSchema>

export const ValConsoleMatchV1EconomyDtoSchema = Schema.Struct({
  loadoutValue: Schema.Number.check(Schema.isInt32()),
  weapon: Schema.String,
  armor: Schema.String,
  remaining: Schema.Number.check(Schema.isInt32()),
  spent: Schema.Number.check(Schema.isInt32()),
})

export type ValConsoleMatchV1EconomyDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1EconomyDtoSchema
>

export const ValConsoleMatchV1AbilityDtoSchema = Schema.Struct({
  grenadeEffects: Schema.optionalKey(Schema.String),
  ability1Effects: Schema.optionalKey(Schema.String),
  ability2Effects: Schema.optionalKey(Schema.String),
  ultimateEffects: Schema.optionalKey(Schema.String),
})

export type ValConsoleMatchV1AbilityDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1AbilityDtoSchema
>

export const ValConsoleMatchV1PlayerRoundStatsDtoSchema = Schema.Struct({
  puuid: Schema.String,
  kills: Schema.Array(ValConsoleMatchV1KillDtoSchema),
  damage: Schema.Array(ValConsoleMatchV1DamageDtoSchema),
  score: Schema.Number.check(Schema.isInt32()),
  economy: ValConsoleMatchV1EconomyDtoSchema,
  ability: ValConsoleMatchV1AbilityDtoSchema,
})

export type ValConsoleMatchV1PlayerRoundStatsDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1PlayerRoundStatsDtoSchema
>

export const ValConsoleMatchV1RoundResultDtoSchema = Schema.Struct({
  roundNum: Schema.Number.check(Schema.isInt32()),
  roundResult: Schema.String,
  roundCeremony: Schema.String,
  winningTeam: Schema.String,
  bombPlanter: Schema.optionalKey(Schema.String.annotate({ description: 'PUUID of player' })),
  bombDefuser: Schema.optionalKey(Schema.String.annotate({ description: 'PUUID of player' })),
  plantRoundTime: Schema.Number.check(Schema.isInt32()),
  plantPlayerLocations: Schema.optionalKey(Schema.Array(ValConsoleMatchV1PlayerLocationsDtoSchema)),
  plantLocation: ValConsoleMatchV1LocationDtoSchema,
  plantSite: Schema.String,
  defuseRoundTime: Schema.Number.check(Schema.isInt32()),
  defusePlayerLocations: Schema.optionalKey(
    Schema.Array(ValConsoleMatchV1PlayerLocationsDtoSchema),
  ),
  defuseLocation: ValConsoleMatchV1LocationDtoSchema,
  playerStats: Schema.Array(ValConsoleMatchV1PlayerRoundStatsDtoSchema),
  roundResultCode: Schema.String,
})

export type ValConsoleMatchV1RoundResultDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1RoundResultDtoSchema
>

export const ValConsoleMatchV1MatchDtoSchema = Schema.Struct({
  matchInfo: ValConsoleMatchV1MatchInfoDtoSchema,
  players: Schema.Array(ValConsoleMatchV1PlayerDtoSchema),
  coaches: Schema.Array(ValConsoleMatchV1CoachDtoSchema),
  teams: Schema.optionalKey(Schema.Array(ValConsoleMatchV1TeamDtoSchema)),
  roundResults: Schema.optionalKey(Schema.Array(ValConsoleMatchV1RoundResultDtoSchema)),
})

export type ValConsoleMatchV1MatchDto = Schema.Schema.Type<typeof ValConsoleMatchV1MatchDtoSchema>

export const ValConsoleMatchV1MatchlistEntryDtoSchema = Schema.Struct({
  matchId: Schema.String,
  gameStartTimeMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  queueId: Schema.String,
})

export type ValConsoleMatchV1MatchlistEntryDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1MatchlistEntryDtoSchema
>

export const ValConsoleMatchV1MatchlistDtoSchema = Schema.Struct({
  puuid: Schema.String,
  history: Schema.Array(ValConsoleMatchV1MatchlistEntryDtoSchema),
})

export type ValConsoleMatchV1MatchlistDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1MatchlistDtoSchema
>

export const ValConsoleMatchV1RecentMatchesDtoSchema = Schema.Struct({
  currentTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  matchIds: Schema.Array(Schema.String).annotate({ description: 'A list of recent match ids.' }),
})

export type ValConsoleMatchV1RecentMatchesDto = Schema.Schema.Type<
  typeof ValConsoleMatchV1RecentMatchesDtoSchema
>

export const ValConsoleRankedV1PlayerDtoSchema = Schema.Struct({
  puuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field may be omitted if the player has been anonymized.',
    }),
  ),
  gameName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field may be omitted if the player has been anonymized.',
    }),
  ),
  tagLine: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field may be omitted if the player has been anonymized.',
    }),
  ),
  leaderboardRank: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  rankedRating: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  numberOfWins: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type ValConsoleRankedV1PlayerDto = Schema.Schema.Type<
  typeof ValConsoleRankedV1PlayerDtoSchema
>

export const ValConsoleRankedV1TierDtoSchema = Schema.Struct({}).annotate({
  description: 'UNKNOWN TYPE.',
})

export type ValConsoleRankedV1TierDto = Schema.Schema.Type<typeof ValConsoleRankedV1TierDtoSchema>

export const ValConsoleRankedV1LeaderboardDtoSchema = Schema.Struct({
  actId: Schema.String.annotate({
    description:
      'The act id for the given leaderboard. Act ids can be found using the val-content API.',
  }),
  totalPlayers: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The total number of players in the leaderboard.' }),
  query: Schema.optionalKey(Schema.String),
  shard: Schema.String.annotate({ description: 'The shard for the given leaderboard.' }),
  players: Schema.Array(ValConsoleRankedV1PlayerDtoSchema),
  tierDetails: Schema.optionalKey(Schema.Array(ValConsoleRankedV1TierDtoSchema)),
})

export type ValConsoleRankedV1LeaderboardDto = Schema.Schema.Type<
  typeof ValConsoleRankedV1LeaderboardDtoSchema
>

export const ValContentV1LocalizedNamesDtoSchema = Schema.Struct({
  'ar-AE': Schema.String,
  'de-DE': Schema.String,
  'en-GB': Schema.optionalKey(Schema.String),
  'en-US': Schema.String,
  'es-ES': Schema.String,
  'es-MX': Schema.String,
  'fr-FR': Schema.String,
  'id-ID': Schema.String,
  'it-IT': Schema.String,
  'ja-JP': Schema.String,
  'ko-KR': Schema.String,
  'pl-PL': Schema.String,
  'pt-BR': Schema.String,
  'ru-RU': Schema.String,
  'th-TH': Schema.String,
  'tr-TR': Schema.String,
  'vi-VN': Schema.String,
  'zh-CN': Schema.String,
  'zh-TW': Schema.String,
})

export type ValContentV1LocalizedNamesDto = Schema.Schema.Type<
  typeof ValContentV1LocalizedNamesDtoSchema
>

export const ValContentV1ContentItemDtoSchema = Schema.Struct({
  name: Schema.String,
  localizedNames: Schema.optionalKey(
    ValContentV1LocalizedNamesDtoSchema.annotate({
      description: 'This field is excluded from the response when a locale is set',
    }),
  ),
  id: Schema.String,
  assetName: Schema.String,
  assetPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is only included for maps and game modes. These values are used in the match response.',
    }),
  ),
})

export type ValContentV1ContentItemDto = Schema.Schema.Type<typeof ValContentV1ContentItemDtoSchema>

export const ValContentV1ActDtoSchema = Schema.Struct({
  name: Schema.String,
  localizedNames: Schema.optionalKey(
    ValContentV1LocalizedNamesDtoSchema.annotate({
      description: 'This field is excluded from the response when a locale is set',
    }),
  ),
  id: Schema.String,
  isActive: Schema.Boolean,
  parentId: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ValContentV1ActDto = Schema.Schema.Type<typeof ValContentV1ActDtoSchema>

export const ValContentV1ContentDtoSchema = Schema.Struct({
  version: Schema.String,
  characters: Schema.Array(ValContentV1ContentItemDtoSchema),
  maps: Schema.Array(ValContentV1ContentItemDtoSchema),
  chromas: Schema.Array(ValContentV1ContentItemDtoSchema),
  skins: Schema.Array(ValContentV1ContentItemDtoSchema),
  skinLevels: Schema.Array(ValContentV1ContentItemDtoSchema),
  equips: Schema.Array(ValContentV1ContentItemDtoSchema),
  gameModes: Schema.Array(ValContentV1ContentItemDtoSchema),
  sprays: Schema.Array(ValContentV1ContentItemDtoSchema),
  sprayLevels: Schema.Array(ValContentV1ContentItemDtoSchema),
  charms: Schema.Array(ValContentV1ContentItemDtoSchema),
  charmLevels: Schema.Array(ValContentV1ContentItemDtoSchema),
  playerCards: Schema.Array(ValContentV1ContentItemDtoSchema),
  playerTitles: Schema.Array(ValContentV1ContentItemDtoSchema),
  acts: Schema.Array(ValContentV1ActDtoSchema),
  ceremonies: Schema.optionalKey(Schema.Array(ValContentV1ContentItemDtoSchema)),
  totems: Schema.optionalKey(Schema.Array(ValContentV1ContentItemDtoSchema)),
})

export type ValContentV1ContentDto = Schema.Schema.Type<typeof ValContentV1ContentDtoSchema>

export const ValMatchV1MatchInfoDtoSchema = Schema.Struct({
  matchId: Schema.String,
  mapId: Schema.String,
  gameVersion: Schema.String,
  gameLengthMillis: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  region: Schema.String,
  gameStartMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  provisioningFlowId: Schema.String,
  isCompleted: Schema.Boolean,
  customGameName: Schema.String,
  queueId: Schema.String,
  gameMode: Schema.String,
  isRanked: Schema.Boolean,
  seasonId: Schema.String,
  premierMatchInfo: Schema.Struct({}),
})

export type ValMatchV1MatchInfoDto = Schema.Schema.Type<typeof ValMatchV1MatchInfoDtoSchema>

export const ValMatchV1AbilityCastsDtoSchema = Schema.Struct({
  grenadeCasts: Schema.Number.check(Schema.isInt32()),
  ability1Casts: Schema.Number.check(Schema.isInt32()),
  ability2Casts: Schema.Number.check(Schema.isInt32()),
  ultimateCasts: Schema.Number.check(Schema.isInt32()),
})

export type ValMatchV1AbilityCastsDto = Schema.Schema.Type<typeof ValMatchV1AbilityCastsDtoSchema>

export const ValMatchV1PlayerStatsDtoSchema = Schema.Struct({
  score: Schema.Number.check(Schema.isInt32()),
  roundsPlayed: Schema.Number.check(Schema.isInt32()),
  kills: Schema.Number.check(Schema.isInt32()),
  deaths: Schema.Number.check(Schema.isInt32()),
  assists: Schema.Number.check(Schema.isInt32()),
  playtimeMillis: Schema.Number.check(Schema.isInt32()),
  abilityCasts: Schema.optionalKey(ValMatchV1AbilityCastsDtoSchema),
})

export type ValMatchV1PlayerStatsDto = Schema.Schema.Type<typeof ValMatchV1PlayerStatsDtoSchema>

export const ValMatchV1PlayerDtoSchema = Schema.Struct({
  puuid: Schema.String,
  gameName: Schema.String,
  tagLine: Schema.String,
  teamId: Schema.String,
  partyId: Schema.String,
  characterId: Schema.optionalKey(Schema.String),
  stats: Schema.optionalKey(ValMatchV1PlayerStatsDtoSchema),
  competitiveTier: Schema.Number.check(Schema.isInt32()),
  isObserver: Schema.Boolean,
  playerCard: Schema.String,
  playerTitle: Schema.String,
  accountLevel: Schema.Number.check(Schema.isInt32()),
})

export type ValMatchV1PlayerDto = Schema.Schema.Type<typeof ValMatchV1PlayerDtoSchema>

export const ValMatchV1CoachDtoSchema = Schema.Struct({
  puuid: Schema.String,
  teamId: Schema.String,
})

export type ValMatchV1CoachDto = Schema.Schema.Type<typeof ValMatchV1CoachDtoSchema>

export const ValMatchV1TeamDtoSchema = Schema.Struct({
  teamId: Schema.String.annotate({
    description:
      'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
  }),
  won: Schema.Boolean,
  roundsPlayed: Schema.Number.check(Schema.isInt32()),
  roundsWon: Schema.Number.check(Schema.isInt32()),
  numPoints: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Team points scored. Number of kills in deathmatch.',
  }),
})

export type ValMatchV1TeamDto = Schema.Schema.Type<typeof ValMatchV1TeamDtoSchema>

export const ValMatchV1LocationDtoSchema = Schema.Struct({
  x: Schema.Number.check(Schema.isInt32()),
  y: Schema.Number.check(Schema.isInt32()),
})

export type ValMatchV1LocationDto = Schema.Schema.Type<typeof ValMatchV1LocationDtoSchema>

export const ValMatchV1PlayerLocationsDtoSchema = Schema.Struct({
  puuid: Schema.String,
  viewRadians: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  location: ValMatchV1LocationDtoSchema,
})

export type ValMatchV1PlayerLocationsDto = Schema.Schema.Type<
  typeof ValMatchV1PlayerLocationsDtoSchema
>

export const ValMatchV1FinishingDamageDtoSchema = Schema.Struct({
  damageType: Schema.String,
  damageItem: Schema.String,
  isSecondaryFireMode: Schema.Boolean,
})

export type ValMatchV1FinishingDamageDto = Schema.Schema.Type<
  typeof ValMatchV1FinishingDamageDtoSchema
>

export const ValMatchV1KillDtoSchema = Schema.Struct({
  timeSinceGameStartMillis: Schema.Number.check(Schema.isInt32()),
  timeSinceRoundStartMillis: Schema.Number.check(Schema.isInt32()),
  killer: Schema.String.annotate({ description: 'PUUID' }),
  victim: Schema.String.annotate({ description: 'PUUID' }),
  victimLocation: ValMatchV1LocationDtoSchema,
  assistants: Schema.Array(Schema.String).annotate({ description: 'List of PUUIDs' }),
  playerLocations: Schema.Array(ValMatchV1PlayerLocationsDtoSchema),
  finishingDamage: ValMatchV1FinishingDamageDtoSchema,
})

export type ValMatchV1KillDto = Schema.Schema.Type<typeof ValMatchV1KillDtoSchema>

export const ValMatchV1DamageDtoSchema = Schema.Struct({
  receiver: Schema.String.annotate({ description: 'PUUID' }),
  damage: Schema.Number.check(Schema.isInt32()),
  legshots: Schema.Number.check(Schema.isInt32()),
  bodyshots: Schema.Number.check(Schema.isInt32()),
  headshots: Schema.Number.check(Schema.isInt32()),
})

export type ValMatchV1DamageDto = Schema.Schema.Type<typeof ValMatchV1DamageDtoSchema>

export const ValMatchV1EconomyDtoSchema = Schema.Struct({
  loadoutValue: Schema.Number.check(Schema.isInt32()),
  weapon: Schema.String,
  armor: Schema.String,
  remaining: Schema.Number.check(Schema.isInt32()),
  spent: Schema.Number.check(Schema.isInt32()),
})

export type ValMatchV1EconomyDto = Schema.Schema.Type<typeof ValMatchV1EconomyDtoSchema>

export const ValMatchV1AbilityDtoSchema = Schema.Struct({
  grenadeEffects: Schema.optionalKey(Schema.String),
  ability1Effects: Schema.optionalKey(Schema.String),
  ability2Effects: Schema.optionalKey(Schema.String),
  ultimateEffects: Schema.optionalKey(Schema.String),
})

export type ValMatchV1AbilityDto = Schema.Schema.Type<typeof ValMatchV1AbilityDtoSchema>

export const ValMatchV1PlayerRoundStatsDtoSchema = Schema.Struct({
  puuid: Schema.String,
  kills: Schema.Array(ValMatchV1KillDtoSchema),
  damage: Schema.Array(ValMatchV1DamageDtoSchema),
  score: Schema.Number.check(Schema.isInt32()),
  economy: ValMatchV1EconomyDtoSchema,
  ability: ValMatchV1AbilityDtoSchema,
})

export type ValMatchV1PlayerRoundStatsDto = Schema.Schema.Type<
  typeof ValMatchV1PlayerRoundStatsDtoSchema
>

export const ValMatchV1RoundResultDtoSchema = Schema.Struct({
  roundNum: Schema.Number.check(Schema.isInt32()),
  roundResult: Schema.String,
  roundCeremony: Schema.String,
  winningTeam: Schema.String,
  winningTeamRole: Schema.String,
  bombPlanter: Schema.optionalKey(Schema.String.annotate({ description: 'PUUID of player' })),
  bombDefuser: Schema.optionalKey(Schema.String.annotate({ description: 'PUUID of player' })),
  plantRoundTime: Schema.Number.check(Schema.isInt32()),
  plantPlayerLocations: Schema.optionalKey(Schema.Array(ValMatchV1PlayerLocationsDtoSchema)),
  plantLocation: ValMatchV1LocationDtoSchema,
  plantSite: Schema.String,
  defuseRoundTime: Schema.Number.check(Schema.isInt32()),
  defusePlayerLocations: Schema.optionalKey(Schema.Array(ValMatchV1PlayerLocationsDtoSchema)),
  defuseLocation: ValMatchV1LocationDtoSchema,
  playerStats: Schema.Array(ValMatchV1PlayerRoundStatsDtoSchema),
  roundResultCode: Schema.String,
})

export type ValMatchV1RoundResultDto = Schema.Schema.Type<typeof ValMatchV1RoundResultDtoSchema>

export const ValMatchV1MatchDtoSchema = Schema.Struct({
  matchInfo: ValMatchV1MatchInfoDtoSchema,
  players: Schema.Array(ValMatchV1PlayerDtoSchema),
  coaches: Schema.Array(ValMatchV1CoachDtoSchema),
  teams: Schema.optionalKey(Schema.Array(ValMatchV1TeamDtoSchema)),
  roundResults: Schema.optionalKey(Schema.Array(ValMatchV1RoundResultDtoSchema)),
})

export type ValMatchV1MatchDto = Schema.Schema.Type<typeof ValMatchV1MatchDtoSchema>

export const ValMatchV1MatchlistEntryDtoSchema = Schema.Struct({
  matchId: Schema.String,
  gameStartTimeMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  queueId: Schema.String,
})

export type ValMatchV1MatchlistEntryDto = Schema.Schema.Type<
  typeof ValMatchV1MatchlistEntryDtoSchema
>

export const ValMatchV1MatchlistDtoSchema = Schema.Struct({
  puuid: Schema.String,
  history: Schema.Array(ValMatchV1MatchlistEntryDtoSchema),
})

export type ValMatchV1MatchlistDto = Schema.Schema.Type<typeof ValMatchV1MatchlistDtoSchema>

export const ValMatchV1RecentMatchesDtoSchema = Schema.Struct({
  currentTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  matchIds: Schema.Array(Schema.String).annotate({ description: 'A list of recent match ids.' }),
})

export type ValMatchV1RecentMatchesDto = Schema.Schema.Type<typeof ValMatchV1RecentMatchesDtoSchema>

export const ValRankedV1PlayerDtoSchema = Schema.Struct({
  puuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field may be omitted if the player has been anonymized.',
    }),
  ),
  gameName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field may be omitted if the player has been anonymized.',
    }),
  ),
  tagLine: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field may be omitted if the player has been anonymized.',
    }),
  ),
  leaderboardRank: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  rankedRating: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  numberOfWins: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  competitiveTier: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  prefix: Schema.optionalKey(Schema.String),
  premierRosterType: Schema.String,
})

export type ValRankedV1PlayerDto = Schema.Schema.Type<typeof ValRankedV1PlayerDtoSchema>

export const ValRankedV1TierDetailDtoSchema = Schema.Struct({
  rankedRatingThreshold: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  startingPage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  startingIndex: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type ValRankedV1TierDetailDto = Schema.Schema.Type<typeof ValRankedV1TierDetailDtoSchema>

export const ValRankedV1LeaderboardDtoSchema = Schema.Struct({
  shard: Schema.String.annotate({ description: 'The shard for the given leaderboard.' }),
  actId: Schema.String.annotate({
    description:
      'The act id for the given leaderboard. Act ids can be found using the val-content API.',
  }),
  totalPlayers: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The total number of players in the leaderboard.' }),
  players: Schema.Array(ValRankedV1PlayerDtoSchema),
  immortalStartingPage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  immortalStartingIndex: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  topTierRRThreshold: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  tierDetails: Schema.optionalKey(Schema.Record(Schema.String, ValRankedV1TierDetailDtoSchema)),
  startIndex: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  query: Schema.optionalKey(Schema.String),
})

export type ValRankedV1LeaderboardDto = Schema.Schema.Type<typeof ValRankedV1LeaderboardDtoSchema>

export const ValStatusV1ContentDtoSchema = Schema.Struct({
  locale: Schema.String,
  content: Schema.String,
})

export type ValStatusV1ContentDto = Schema.Schema.Type<typeof ValStatusV1ContentDtoSchema>

export const ValStatusV1UpdateDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  author: Schema.String,
  publish: Schema.Boolean,
  publish_locations: Schema.Array(Schema.Literals(['riotclient', 'riotstatus', 'game'])).annotate({
    description: '(Legal values: riotclient, riotstatus, game)',
  }),
  translations: Schema.Array(ValStatusV1ContentDtoSchema),
  created_at: Schema.String,
  updated_at: Schema.String,
})

export type ValStatusV1UpdateDto = Schema.Schema.Type<typeof ValStatusV1UpdateDtoSchema>

export const ValStatusV1StatusDtoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  maintenance_status: Schema.Literals(['scheduled', 'in_progress', 'complete']).annotate({
    description: '(Legal values:  scheduled,  in_progress,  complete)',
  }),
  incident_severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
    description: '(Legal values:  info,  warning,  critical)',
  }),
  titles: Schema.Array(ValStatusV1ContentDtoSchema),
  updates: Schema.Array(ValStatusV1UpdateDtoSchema),
  created_at: Schema.String,
  archive_at: Schema.String,
  updated_at: Schema.String,
  platforms: Schema.Array(
    Schema.Literals(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch']),
  ).annotate({ description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' }),
})

export type ValStatusV1StatusDto = Schema.Schema.Type<typeof ValStatusV1StatusDtoSchema>

export const ValStatusV1PlatformDataDtoSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  locales: Schema.Array(Schema.String),
  maintenances: Schema.Array(ValStatusV1StatusDtoSchema),
  incidents: Schema.Array(ValStatusV1StatusDtoSchema),
})

export type ValStatusV1PlatformDataDto = Schema.Schema.Type<typeof ValStatusV1PlatformDataDtoSchema>

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  description: 'API key in query param.',
  name: 'api_key',
  in: 'query',
}
export const XRiotTokenSecurityScheme = {
  type: 'apiKey',
  description: 'API key in header.',
  name: 'X-Riot-Token',
  in: 'header',
}
export const RsoSecurityScheme = {
  type: 'oauth2',
  description: 'Riot Sign-On (RSO).',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.riotgames.com/authorize',
      tokenUrl: 'https://auth.riotgames.com/token',
      scopes: {
        openid: 'Required, scope for authentication.',
        cpid: 'Returns the game region for League of Legends.',
        offline_access:
          'Allows Refresh Tokens to be used to retrieve new access_tokens that have access to the /userinfo endpoint.',
      },
    },
  },
}

export const getRiotAccountV1AccountsByPuuidPuuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })),
  response: Schema.toStandardSchemaV1(AccountV1AccountDtoSchema),
})

export const getRiotAccountV1AccountsByRiotIdGameNameTagLineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tagLine: Schema.String, gameName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AccountV1AccountDtoSchema),
})

export const getRiotAccountV1AccountsMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountV1AccountDtoSchema),
})

export const getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ game: Schema.Literals(['val', 'lor', '2xko']), puuid: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AccountV1ActiveShardDtoSchema),
})

export const getRiotAccountV1RegionByGameGameByPuuidPuuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ puuid: Schema.String, game: Schema.Literals(['lol', 'tft']) }),
  ),
  response: Schema.toStandardSchemaV1(AccountV1AccountRegionDTOSchema),
})

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ChampionMasteryV4ChampionMasteryDtoSchema)),
})

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        encryptedPUUID: Schema.String,
        championId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(ChampionMasteryV4ChampionMasteryDtoSchema),
  })

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        count: Schema.optionalKey(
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
            .check(Schema.isInt32()),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ChampionMasteryV4ChampionMasteryDtoSchema)),
  })

export const getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getLolPlatformV3ChampionRotationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ChampionV3ChampionInfoSchema),
})

export const getLolClashV1PlayersByPuuidPuuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClashV1PlayerDtoSchema)),
})

export const getLolClashV1TeamsTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(ClashV1TeamDtoSchema),
})

export const getLolClashV1TournamentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ClashV1TournamentDtoSchema)),
})

export const getLolClashV1TournamentsByTeamTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(ClashV1TournamentDtoSchema),
})

export const getLolClashV1TournamentsTournamentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tournamentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClashV1TournamentDtoSchema),
})

export const getLolLeagueExpV4EntriesQueueTierDivisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_TFT', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
      tier: Schema.Literals([
        'CHALLENGER',
        'GRANDMASTER',
        'MASTER',
        'DIAMOND',
        'EMERALD',
        'PLATINUM',
        'GOLD',
        'SILVER',
        'BRONZE',
        'IRON',
      ]),
      division: Schema.Literals(['I', 'II', 'III', 'IV']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LeagueExpV4LeagueEntryDTOSchema)),
})

export const getLolLeagueV4ChallengerleaguesByQueueQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
    }),
  ),
  response: Schema.toStandardSchemaV1(LeagueV4LeagueListDTOSchema),
})

export const getLolLeagueV4EntriesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(LeagueV4LeagueEntryDTOSchema)),
})

export const getLolLeagueV4EntriesQueueTierDivisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      division: Schema.Literals(['I', 'II', 'III', 'IV']),
      tier: Schema.Literals(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
      queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LeagueV4LeagueEntryDTOSchema)),
})

export const getLolLeagueV4GrandmasterleaguesByQueueQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
    }),
  ),
  response: Schema.toStandardSchemaV1(LeagueV4LeagueListDTOSchema),
})

export const getLolLeagueV4MasterleaguesByQueueQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.Literals(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
    }),
  ),
  response: Schema.toStandardSchemaV1(LeagueV4LeagueListDTOSchema),
})

export const getLolChallengesV1ChallengesConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LolChallengesV1ChallengeConfigInfoDtoSchema)),
})

export const getLolChallengesV1ChallengesPercentilesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Number)),
  ),
})

export const getLolChallengesV1ChallengesChallengeIdConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      challengeId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LolChallengesV1ChallengeConfigInfoDtoSchema),
})

export const getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        level: Schema.Literals([
          'NONE',
          'IRON',
          'BRONZE',
          'SILVER',
          'GOLD',
          'PLATINUM',
          'DIAMOND',
          'MASTER',
          'GRANDMASTER',
          'CHALLENGER',
          'HIGHEST_NOT_LEADERBOARD_ONLY',
          'HIGHEST',
          'LOWEST',
        ]),
        challengeId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(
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
            .check(Schema.isInt32()),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(LolChallengesV1ApexPlayerInfoDtoSchema)),
  },
)

export const getLolChallengesV1ChallengesChallengeIdPercentilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      challengeId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Number)),
})

export const getLolChallengesV1PlayerDataPuuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })),
  response: Schema.toStandardSchemaV1(LolChallengesV1PlayerInfoDtoSchema),
})

export const getLolRsoMatchV1MatchesIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      start: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      type: Schema.optionalKey(Schema.Literals(['ranked', 'normal', 'tourney', 'tutorial'])),
      queue: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      endTime: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      startTime: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getLolRsoMatchV1MatchesMatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })),
  response: Schema.toStandardSchemaV1(MatchV5MatchDtoSchema),
})

export const getLolRsoMatchV1MatchesMatchIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })),
  response: Schema.toStandardSchemaV1(MatchV5TimelineDtoSchema),
})

export const getLolStatusV4PlatformDataHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LolStatusV4PlatformDataDtoSchema),
})

export const getLolMatchV5MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      endTime: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      queue: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      type: Schema.optionalKey(Schema.Literals(['ranked', 'normal', 'tourney', 'tutorial'])),
      start: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      count: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getLolMatchV5MatchesReplaysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MatchV5ReplayDTOSchema),
})

export const getLolMatchV5MatchesMatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })),
  response: Schema.toStandardSchemaV1(MatchV5MatchDtoSchema),
})

export const getLolMatchV5MatchesMatchIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })),
  response: Schema.toStandardSchemaV1(MatchV5TimelineDtoSchema),
})

export const getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
  response: Schema.toStandardSchemaV1(SpectatorTftV5CurrentGameInfoSchema),
})

export const getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
  response: Schema.toStandardSchemaV1(SpectatorV5CurrentGameInfoSchema),
})

export const getLolSummonerV4SummonersByPuuidEncryptedPUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
  response: Schema.toStandardSchemaV1(SummonerV4SummonerDTOSchema),
})

export const getLolSummonerV4SummonersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SummonerV4SummonerDTOSchema),
})

export const postLolTournamentStubV5CodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      tournamentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TournamentStubV5TournamentCodeParametersV5Schema),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getLolTournamentStubV5CodesTournamentCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
  response: Schema.toStandardSchemaV1(TournamentStubV5TournamentCodeV5DTOSchema),
})

export const getLolTournamentStubV5LobbyEventsByCodeTournamentCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
  response: Schema.toStandardSchemaV1(TournamentStubV5LobbyEventV5DTOWrapperSchema),
})

export const postLolTournamentStubV5ProvidersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TournamentStubV5ProviderRegistrationParametersV5Schema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const postLolTournamentStubV5TournamentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TournamentStubV5TournamentRegistrationParametersV5Schema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const postLolTournamentV5CodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tournamentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      count: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TournamentV5TournamentCodeParametersV5Schema),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getLolTournamentV5CodesTournamentCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
  response: Schema.toStandardSchemaV1(TournamentV5TournamentCodeV5DTOSchema),
})

export const putLolTournamentV5CodesTournamentCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
  json: Schema.toStandardSchemaV1(TournamentV5TournamentCodeUpdateParametersV5Schema),
})

export const getLolTournamentV5GamesByCodeTournamentCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TournamentV5TournamentGamesV5Schema)),
})

export const getLolTournamentV5LobbyEventsByCodeTournamentCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tournamentCode: Schema.String })),
  response: Schema.toStandardSchemaV1(TournamentV5LobbyEventV5DTOWrapperSchema),
})

export const postLolTournamentV5ProvidersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TournamentV5ProviderRegistrationParametersV5Schema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const postLolTournamentV5TournamentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TournamentV5TournamentRegistrationParametersV5Schema),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getLorDeckV1DecksMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LorDeckV1DeckDtoSchema)),
})

export const postLorDeckV1DecksMeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LorDeckV1NewDeckDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getLorInventoryV1CardsMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LorInventoryV1CardDtoSchema)),
})

export const getLorMatchV1MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getLorMatchV1MatchesMatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })),
  response: Schema.toStandardSchemaV1(LorMatchV1MatchDtoSchema),
})

export const getLorRankedV1LeaderboardsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LorRankedV1LeaderboardDtoSchema),
})

export const getLorStatusV1PlatformDataHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LorStatusV1PlatformDataDtoSchema),
})

export const getRiftboundContentV1ContentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(RiftboundContentV1RiftboundContentDTOSchema),
})

export const getTftLeagueV1ByPuuidPuuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TftLeagueV1LeagueEntryDTOSchema)),
})

export const getTftLeagueV1ChallengerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(TftLeagueV1LeagueListDTOSchema),
})

export const getTftLeagueV1EntriesTierDivisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tier: Schema.Literals(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
      division: Schema.Literals(['I', 'II', 'III', 'IV']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
      page: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TftLeagueV1LeagueEntryDTOSchema)),
})

export const getTftLeagueV1GrandmasterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(TftLeagueV1LeagueListDTOSchema),
})

export const getTftLeagueV1MasterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(TftLeagueV1LeagueListDTOSchema),
})

export const getTftLeagueV1RatedLaddersQueueTopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queue: Schema.Literal('RANKED_TFT_TURBO') })),
  response: Schema.toStandardSchemaV1(Schema.Array(TftLeagueV1TopRatedLadderEntryDtoSchema)),
})

export const getTftMatchV1MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      endTime: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      startTime: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      count: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getTftMatchV1MatchesMatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })),
  response: Schema.toStandardSchemaV1(TftMatchV1MatchDtoSchema),
})

export const getTftStatusV1PlatformDataHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TftStatusV1PlatformDataDtoSchema),
})

export const getTftSummonerV1SummonersByPuuidEncryptedPUUIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })),
  response: Schema.toStandardSchemaV1(TftSummonerV1SummonerDTOSchema),
})

export const getTftSummonerV1SummonersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TftSummonerV1SummonerDTOSchema),
})

export const getValMatchConsoleV1MatchesMatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })),
  response: Schema.toStandardSchemaV1(ValConsoleMatchV1MatchDtoSchema),
})

export const getValMatchConsoleV1MatchlistsByPuuidPuuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ platformType: Schema.Literals(['playstation', 'xbox']) }),
  ),
  response: Schema.toStandardSchemaV1(ValConsoleMatchV1MatchlistDtoSchema),
})

export const getValMatchConsoleV1RecentMatchesByQueueQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.Literals([
        'console_unrated',
        'console_swiftplay',
        'console_hurm',
        'console_deathmatch',
        'console_competitive',
        'console_skirmish2v2',
        'console_skirmishascension1v1',
        'console_skirmishascension2v2',
        'console_abilitydraftarena',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(ValConsoleMatchV1RecentMatchesDtoSchema),
})

export const getValConsoleRankedV1LeaderboardsByActActIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      platformType: Schema.Literals(['playstation', 'xbox']),
      startIndex: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      size: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ValConsoleRankedV1LeaderboardDtoSchema),
})

export const getValContentV1ContentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ValContentV1ContentDtoSchema),
})

export const getValMatchV1MatchesMatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })),
  response: Schema.toStandardSchemaV1(ValMatchV1MatchDtoSchema),
})

export const getValMatchV1MatchlistsByPuuidPuuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })),
  response: Schema.toStandardSchemaV1(ValMatchV1MatchlistDtoSchema),
})

export const getValMatchV1RecentMatchesByQueueQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.Literals([
        'competitive',
        'unrated',
        'spikerush',
        'tournamentmode',
        'deathmatch',
        'onefa',
        'ggteam',
        'hurm',
        'swiftplay',
        'skirmish2v2',
        'skirmishascension1v1',
        'skirmishascension2v2',
        'test',
        'abilitydraftarena',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(ValMatchV1RecentMatchesDtoSchema),
})

export const getValRankedV1LeaderboardsByActActIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      startIndex: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ValRankedV1LeaderboardDtoSchema),
})

export const getValStatusV1PlatformDataHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ValStatusV1PlatformDataDtoSchema),
})

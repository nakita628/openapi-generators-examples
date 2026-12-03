import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z.object({
  status: z
    .object({ status_code: z.int().exactOptional(), message: z.string().exactOptional() })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const AccountV1AccountDtoSchema = z.object({
  puuid: z.string().meta({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
  gameName: z
    .string()
    .meta({
      description:
        "This field may be excluded from the response if the account doesn't have a gameName.",
    })
    .exactOptional(),
  tagLine: z
    .string()
    .meta({
      description:
        "This field may be excluded from the response if the account doesn't have a tagLine.",
    })
    .exactOptional(),
})

export type AccountV1AccountDto = z.infer<typeof AccountV1AccountDtoSchema>

export const AccountV1AccountRegionDTOSchema = z
  .object({
    puuid: z
      .string()
      .meta({
        description:
          'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
      }),
    game: z.string().meta({ description: 'Game to lookup active region' }),
    region: z.string().meta({ description: 'Player active region' }),
  })
  .meta({ description: 'Account region' })

export type AccountV1AccountRegionDTO = z.infer<typeof AccountV1AccountRegionDTOSchema>

export const AccountV1ActiveShardDtoSchema = z.object({
  puuid: z.string(),
  game: z.string(),
  activeShard: z.string(),
})

export type AccountV1ActiveShardDto = z.infer<typeof AccountV1ActiveShardDtoSchema>

export const ChampionMasteryV4RewardConfigDtoSchema = z
  .object({
    rewardValue: z.string().meta({ description: 'Reward value' }),
    rewardType: z.string().meta({ description: 'Reward type' }),
    maximumReward: z.int32().meta({ description: 'Maximun reward' }),
  })
  .meta({ description: 'This object contains required reward config information.' })

export type ChampionMasteryV4RewardConfigDto = z.infer<
  typeof ChampionMasteryV4RewardConfigDtoSchema
>

export const ChampionMasteryV4NextSeasonMilestonesDtoSchema = z
  .object({
    requireGradeCounts: z.record(z.string(), z.int32()),
    rewardMarks: z.int32().meta({ description: 'Reward marks.' }),
    bonus: z.boolean().meta({ description: 'Bonus.' }),
    rewardConfig: ChampionMasteryV4RewardConfigDtoSchema.meta({
      description: 'Reward configuration.',
    }).exactOptional(),
    totalGamesRequires: z.int32(),
  })
  .meta({ description: 'This object contains required next season milestone information.' })

export type ChampionMasteryV4NextSeasonMilestonesDto = z.infer<
  typeof ChampionMasteryV4NextSeasonMilestonesDtoSchema
>

export const ChampionMasteryV4ChampionMasteryDtoSchema = z
  .object({
    puuid: z
      .string()
      .meta({
        description:
          'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
      }),
    championPointsUntilNextLevel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion.',
      }),
    chestGranted: z
      .boolean()
      .meta({ description: 'Is chest granted for this champion or not in current season.' })
      .exactOptional(),
    championId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Champion ID for this entry.' }),
    lastPlayTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Last time this champion was played by this player - in Unix milliseconds time format.',
      }),
    championLevel: z
      .int32()
      .meta({ description: 'Champion level for specified player and champion combination.' }),
    championPoints: z
      .int32()
      .meta({
        description:
          'Total number of champion points for this player and champion combination - they are used to determine championLevel.',
      }),
    championPointsSinceLastLevel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of points earned since current level has been achieved.' }),
    markRequiredForNextLevel: z.int32(),
    championSeasonMilestone: z.int32(),
    nextSeasonMilestone: ChampionMasteryV4NextSeasonMilestonesDtoSchema,
    tokensEarned: z
      .int32()
      .meta({
        description:
          'The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0.',
      }),
    milestoneGrades: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'This object contains single Champion Mastery information for player and champion combination.',
  })

export type ChampionMasteryV4ChampionMasteryDto = z.infer<
  typeof ChampionMasteryV4ChampionMasteryDtoSchema
>

export const ChampionV3ChampionInfoSchema = z.object({
  newplayer: z.array(z.int32()),
  sr: z.array(z.int32()),
})

export type ChampionV3ChampionInfo = z.infer<typeof ChampionV3ChampionInfoSchema>

export const ChampionV3ArraySchema = z.object({}).meta({ description: 'UNKNOWN TYPE.' })

export type ChampionV3Array = z.infer<typeof ChampionV3ArraySchema>

export const ClashV1PlayerDtoSchema = z.object({
  puuid: z.string(),
  teamId: z.string().exactOptional(),
  position: z
    .enum(['UNSELECTED', 'FILL', 'TOP', 'JUNGLE', 'MIDDLE', 'BOTTOM', 'UTILITY'])
    .meta({
      description: '(Legal values:  UNSELECTED,  FILL,  TOP,  JUNGLE,  MIDDLE,  BOTTOM,  UTILITY)',
    }),
  role: z.enum(['CAPTAIN', 'MEMBER']).meta({ description: '(Legal values:  CAPTAIN,  MEMBER)' }),
})

export type ClashV1PlayerDto = z.infer<typeof ClashV1PlayerDtoSchema>

export const ClashV1TeamDtoSchema = z.object({
  id: z.string(),
  tournamentId: z.int32(),
  name: z.string(),
  iconId: z.int32(),
  tier: z.int32(),
  captain: z.string().meta({ description: 'Summoner ID of the team captain.' }),
  abbreviation: z.string(),
  players: z.array(ClashV1PlayerDtoSchema).meta({ description: 'Team members.' }),
})

export type ClashV1TeamDto = z.infer<typeof ClashV1TeamDtoSchema>

export const ClashV1TournamentPhaseDtoSchema = z.object({
  id: z.int32(),
  registrationTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  startTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  cancelled: z.boolean(),
})

export type ClashV1TournamentPhaseDto = z.infer<typeof ClashV1TournamentPhaseDtoSchema>

export const ClashV1TournamentDtoSchema = z.object({
  id: z.int32(),
  themeId: z.int32(),
  nameKey: z.string(),
  nameKeySecondary: z.string(),
  schedule: z.array(ClashV1TournamentPhaseDtoSchema).meta({ description: 'Tournament phase.' }),
})

export type ClashV1TournamentDto = z.infer<typeof ClashV1TournamentDtoSchema>

export const LeagueExpV4MiniSeriesDTOSchema = z.object({
  losses: z.int32(),
  progress: z.string(),
  target: z.int32(),
  wins: z.int32(),
})

export type LeagueExpV4MiniSeriesDTO = z.infer<typeof LeagueExpV4MiniSeriesDTOSchema>

export const LeagueExpV4LeagueEntryDTOSchema = z.object({
  leagueId: z.string().exactOptional(),
  summonerId: z.string().meta({ description: "Player's summonerId (Encrypted)" }).exactOptional(),
  puuid: z.string().meta({ description: "Player's encrypted puuid." }),
  queueType: z.string(),
  tier: z.string(),
  rank: z.string().meta({ description: "The player's division within a tier." }),
  leaguePoints: z.int32(),
  wins: z
    .int32()
    .meta({ description: 'Winning team on Summoners Rift. First placement in Teamfight Tactics.' }),
  losses: z
    .int32()
    .meta({
      description:
        'Losing team on Summoners Rift. Second through eighth placement in Teamfight Tactics.',
    }),
  hotStreak: z.boolean(),
  veteran: z.boolean(),
  freshBlood: z.boolean(),
  inactive: z.boolean(),
  miniSeries: LeagueExpV4MiniSeriesDTOSchema.exactOptional(),
})

export type LeagueExpV4LeagueEntryDTO = z.infer<typeof LeagueExpV4LeagueEntryDTOSchema>

export const LeagueV4MiniSeriesDTOSchema = z.object({
  losses: z.int32(),
  progress: z.string(),
  target: z.int32(),
  wins: z.int32(),
})

export type LeagueV4MiniSeriesDTO = z.infer<typeof LeagueV4MiniSeriesDTOSchema>

export const LeagueV4LeagueItemDTOSchema = z.object({
  freshBlood: z.boolean(),
  wins: z.int32().meta({ description: 'Winning team on Summoners Rift.' }),
  miniSeries: LeagueV4MiniSeriesDTOSchema.exactOptional(),
  inactive: z.boolean(),
  veteran: z.boolean(),
  hotStreak: z.boolean(),
  rank: z.string(),
  leaguePoints: z.int32(),
  losses: z.int32().meta({ description: 'Losing team on Summoners Rift.' }),
  puuid: z.string().meta({ description: "Player's encrypted puuid." }),
  summonerId: z
    .string()
    .meta({
      description:
        'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
    })
    .exactOptional(),
})

export type LeagueV4LeagueItemDTO = z.infer<typeof LeagueV4LeagueItemDTOSchema>

export const LeagueV4LeagueListDTOSchema = z.object({
  leagueId: z.string().exactOptional(),
  entries: z.array(LeagueV4LeagueItemDTOSchema),
  tier: z.string(),
  name: z.string().exactOptional(),
  queue: z.string().exactOptional(),
})

export type LeagueV4LeagueListDTO = z.infer<typeof LeagueV4LeagueListDTOSchema>

export const LeagueV4LeagueEntryDTOSchema = z.object({
  leagueId: z.string().exactOptional(),
  puuid: z.string().meta({ description: "Player's encrypted puuid." }),
  queueType: z.string(),
  tier: z.string().exactOptional(),
  rank: z.string().meta({ description: "The player's division within a tier." }).exactOptional(),
  leaguePoints: z.int32(),
  wins: z.int32().meta({ description: 'Winning team on Summoners Rift.' }),
  losses: z.int32().meta({ description: 'Losing team on Summoners Rift.' }),
  hotStreak: z.boolean(),
  veteran: z.boolean(),
  freshBlood: z.boolean(),
  inactive: z.boolean(),
  miniSeries: LeagueV4MiniSeriesDTOSchema.exactOptional(),
  summonerId: z
    .string()
    .meta({
      description:
        'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
    })
    .exactOptional(),
})

export type LeagueV4LeagueEntryDTO = z.infer<typeof LeagueV4LeagueEntryDTOSchema>

export const LolChallengesV1ChallengeConfigInfoDtoSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  localizedNames: z.record(z.string(), z.record(z.string(), z.string())),
  state: z
    .enum(['DISABLED', 'HIDDEN', 'ENABLED', 'ARCHIVED'])
    .meta({
      description:
        'DISABLED - not visible and not calculated, HIDDEN - not visible, but calculated, ENABLED - visible and calculated, ARCHIVED - visible, but not calculated',
    }),
  tracking: z
    .enum(['LIFETIME', 'SEASON'])
    .meta({
      description:
        'LIFETIME - stats are incremented without reset, SEASON - stats are accumulated by season and reset at the beginning of new season',
    })
    .exactOptional(),
  startTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  endTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  leaderboard: z.boolean(),
  thresholds: z.record(z.string(), z.number()),
})

export type LolChallengesV1ChallengeConfigInfoDto = z.infer<
  typeof LolChallengesV1ChallengeConfigInfoDtoSchema
>

export const LolChallengesV1StateSchema = z
  .object({})
  .meta({
    description:
      'DISABLED - not visible and not calculated,\nHIDDEN - not visible, but calculated,\nENABLED - visible and calculated,\nARCHIVED - visible, but not calculated',
  })

export type LolChallengesV1State = z.infer<typeof LolChallengesV1StateSchema>

export const LolChallengesV1TrackingSchema = z
  .object({})
  .meta({
    description:
      'LIFETIME - stats are incremented without reset,\nSEASON - stats are accumulated by season and reset at the beginning of new season',
  })

export type LolChallengesV1Tracking = z.infer<typeof LolChallengesV1TrackingSchema>

export const LolChallengesV1ApexPlayerInfoDtoSchema = z.object({
  puuid: z.string(),
  value: z.number(),
  position: z.int32(),
})

export type LolChallengesV1ApexPlayerInfoDto = z.infer<
  typeof LolChallengesV1ApexPlayerInfoDtoSchema
>

export const LolChallengesV1LevelSchema = z
  .object({})
  .meta({
    description:
      '0 NONE,\n1 IRON,\n2 BRONZE,\n3 SILVER,\n4 GOLD,\n5 PLATINUM,\n6 DIAMOND,\n7 MASTER,\n8 GRANDMASTER,\n9 CHALLENGER',
  })

export type LolChallengesV1Level = z.infer<typeof LolChallengesV1LevelSchema>

export const LolChallengesV1ChallengeInfoDtoSchema = z.object({
  percentile: z.number(),
  playersInLevel: z.int32().exactOptional(),
  achievedTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  value: z.number(),
  challengeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  level: z
    .enum([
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
    ])
    .meta({
      description:
        '(Legal values:  NONE,  IRON,  BRONZE,  SILVER,  GOLD,  PLATINUM,  DIAMOND,  MASTER,  GRANDMASTER,  CHALLENGER,  HIGHEST_NOT_LEADERBOARD_ONLY,  HIGHEST,  LOWEST)',
    }),
  position: z.int32().exactOptional(),
})

export type LolChallengesV1ChallengeInfoDto = z.infer<typeof LolChallengesV1ChallengeInfoDtoSchema>

export const LolChallengesV1PlayerClientPreferencesDtoSchema = z.object({
  bannerAccent: z.string().exactOptional(),
  title: z.string().exactOptional(),
  challengeIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  crestBorder: z.string().exactOptional(),
  prestigeCrestBorderLevel: z.int32().exactOptional(),
})

export type LolChallengesV1PlayerClientPreferencesDto = z.infer<
  typeof LolChallengesV1PlayerClientPreferencesDtoSchema
>

export const LolChallengesV1ChallengePointDtoSchema = z.object({
  level: z.string(),
  current: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  max: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  percentile: z.number().exactOptional(),
  position: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type LolChallengesV1ChallengePointDto = z.infer<
  typeof LolChallengesV1ChallengePointDtoSchema
>

export const LolChallengesV1PlayerInfoDtoSchema = z.object({
  challenges: z.array(LolChallengesV1ChallengeInfoDtoSchema),
  preferences: LolChallengesV1PlayerClientPreferencesDtoSchema,
  totalPoints: LolChallengesV1ChallengePointDtoSchema,
  categoryPoints: z.record(z.string(), LolChallengesV1ChallengePointDtoSchema),
})

export type LolChallengesV1PlayerInfoDto = z.infer<typeof LolChallengesV1PlayerInfoDtoSchema>

export const LolRsoMatchV1MatchDtoSchema = z.object({}).meta({ description: 'UNKNOWN TYPE.' })

export type LolRsoMatchV1MatchDto = z.infer<typeof LolRsoMatchV1MatchDtoSchema>

export const LolRsoMatchV1TimelineDtoSchema = z.object({}).meta({ description: 'UNKNOWN TYPE.' })

export type LolRsoMatchV1TimelineDto = z.infer<typeof LolRsoMatchV1TimelineDtoSchema>

export const LolStatusV4ContentDtoSchema = z.object({ locale: z.string(), content: z.string() })

export type LolStatusV4ContentDto = z.infer<typeof LolStatusV4ContentDtoSchema>

export const LolStatusV4UpdateDtoSchema = z.object({
  id: z.int32(),
  author: z.string(),
  publish: z.boolean(),
  publish_locations: z
    .array(z.enum(['riotclient', 'riotstatus', 'game']))
    .meta({ description: '(Legal values: riotclient, riotstatus, game)' }),
  translations: z.array(LolStatusV4ContentDtoSchema),
  created_at: z.string(),
  updated_at: z.string(),
})

export type LolStatusV4UpdateDto = z.infer<typeof LolStatusV4UpdateDtoSchema>

export const LolStatusV4StatusDtoSchema = z.object({
  id: z.int32(),
  maintenance_status: z
    .enum(['scheduled', 'in_progress', 'complete'])
    .meta({ description: '(Legal values:  scheduled,  in_progress,  complete)' })
    .exactOptional(),
  incident_severity: z
    .enum(['info', 'warning', 'critical'])
    .meta({ description: '(Legal values:  info,  warning,  critical)' })
    .exactOptional(),
  titles: z.array(LolStatusV4ContentDtoSchema),
  updates: z.array(LolStatusV4UpdateDtoSchema),
  created_at: z.string(),
  archive_at: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
  platforms: z
    .array(z.enum(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch']))
    .meta({ description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' }),
})

export type LolStatusV4StatusDto = z.infer<typeof LolStatusV4StatusDtoSchema>

export const LolStatusV4PlatformDataDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  locales: z.array(z.string()),
  maintenances: z.array(LolStatusV4StatusDtoSchema),
  incidents: z.array(LolStatusV4StatusDtoSchema),
})

export type LolStatusV4PlatformDataDto = z.infer<typeof LolStatusV4PlatformDataDtoSchema>

export const LorDeckV1DeckDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string(),
})

export type LorDeckV1DeckDto = z.infer<typeof LorDeckV1DeckDtoSchema>

export const LorDeckV1NewDeckDtoSchema = z.object({ name: z.string(), code: z.string() })

export type LorDeckV1NewDeckDto = z.infer<typeof LorDeckV1NewDeckDtoSchema>

export const LorInventoryV1CardDtoSchema = z.object({ code: z.string(), count: z.string() })

export type LorInventoryV1CardDto = z.infer<typeof LorInventoryV1CardDtoSchema>

export const LorMatchV1MetadataDtoSchema = z.object({
  data_version: z.string().meta({ description: 'Match data version.' }),
  match_id: z.string().meta({ description: 'Match id.' }),
  participants: z.array(z.string()).meta({ description: 'A list of participant PUUIDs.' }),
})

export type LorMatchV1MetadataDto = z.infer<typeof LorMatchV1MetadataDtoSchema>

export const LorMatchV1PlayerDtoSchema = z.object({
  puuid: z.string(),
  deck_id: z.string(),
  deck_code: z
    .string()
    .meta({
      description:
        'Code for the deck played. Refer to LOR documentation for details on deck codes.',
    }),
  factions: z.array(z.string()),
  game_outcome: z.string(),
  order_of_play: z.int32().meta({ description: 'The order in which the players took turns.' }),
})

export type LorMatchV1PlayerDto = z.infer<typeof LorMatchV1PlayerDtoSchema>

export const LorMatchV1InfoDtoSchema = z.object({
  game_mode: z
    .enum(['Constructed', 'Expeditions', 'Tutorial'])
    .meta({ description: '(Legal values:  Constructed,  Expeditions,  Tutorial)' }),
  game_type: z
    .enum(['Ranked', 'Normal', 'AI', 'Tutorial', 'VanillaTrial', 'Singleton', 'StandardGauntlet'])
    .meta({
      description:
        '(Legal values:  Ranked,  Normal,  AI,  Tutorial,  VanillaTrial,  Singleton,  StandardGauntlet)',
    }),
  game_start_time_utc: z.string(),
  game_version: z.string(),
  game_format: z
    .enum(['standard', 'eternal'])
    .meta({ description: '(Legal values:  standard,  eternal)' }),
  players: z.array(LorMatchV1PlayerDtoSchema),
  total_turn_count: z.int32().meta({ description: 'Total turns taken by both players.' }),
})

export type LorMatchV1InfoDto = z.infer<typeof LorMatchV1InfoDtoSchema>

export const LorMatchV1MatchDtoSchema = z.object({
  metadata: LorMatchV1MetadataDtoSchema.meta({ description: 'Match metadata.' }),
  info: LorMatchV1InfoDtoSchema.meta({ description: 'Match info.' }),
})

export type LorMatchV1MatchDto = z.infer<typeof LorMatchV1MatchDtoSchema>

export const LorRankedV1PlayerDtoSchema = z.object({
  name: z.string(),
  rank: z.int32(),
  lp: z.int32().meta({ description: 'League points.' }),
})

export type LorRankedV1PlayerDto = z.infer<typeof LorRankedV1PlayerDtoSchema>

export const LorRankedV1LeaderboardDtoSchema = z.object({
  players: z
    .array(LorRankedV1PlayerDtoSchema)
    .meta({ description: 'A list of players in Master tier.' }),
})

export type LorRankedV1LeaderboardDto = z.infer<typeof LorRankedV1LeaderboardDtoSchema>

export const LorStatusV1ContentDtoSchema = z.object({ locale: z.string(), content: z.string() })

export type LorStatusV1ContentDto = z.infer<typeof LorStatusV1ContentDtoSchema>

export const LorStatusV1UpdateDtoSchema = z.object({
  id: z.int32(),
  author: z.string(),
  publish: z.boolean(),
  publish_locations: z
    .array(z.enum(['riotclient', 'riotstatus', 'game']))
    .meta({ description: '(Legal values: riotclient, riotstatus, game)' }),
  translations: z.array(LorStatusV1ContentDtoSchema),
  created_at: z.string(),
  updated_at: z.string(),
})

export type LorStatusV1UpdateDto = z.infer<typeof LorStatusV1UpdateDtoSchema>

export const LorStatusV1StatusDtoSchema = z.object({
  id: z.int32(),
  maintenance_status: z
    .enum(['scheduled', 'in_progress', 'complete'])
    .meta({ description: '(Legal values:  scheduled,  in_progress,  complete)' }),
  incident_severity: z
    .enum(['info', 'warning', 'critical'])
    .meta({ description: '(Legal values:  info,  warning,  critical)' }),
  titles: z.array(LorStatusV1ContentDtoSchema),
  updates: z.array(LorStatusV1UpdateDtoSchema),
  created_at: z.string(),
  archive_at: z.string(),
  updated_at: z.string(),
  platforms: z
    .array(z.enum(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch']))
    .meta({ description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' }),
})

export type LorStatusV1StatusDto = z.infer<typeof LorStatusV1StatusDtoSchema>

export const LorStatusV1PlatformDataDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  locales: z.array(z.string()),
  maintenances: z.array(LorStatusV1StatusDtoSchema),
  incidents: z.array(LorStatusV1StatusDtoSchema),
})

export type LorStatusV1PlatformDataDto = z.infer<typeof LorStatusV1PlatformDataDtoSchema>

export const MatchV5ReplayDTOSchema = z.object({
  total: z.int32().meta({ description: 'Total of replay files' }),
  matchFileURLs: z.array(z.string()),
})

export type MatchV5ReplayDTO = z.infer<typeof MatchV5ReplayDTOSchema>

export const MatchV5MetadataDtoSchema = z.object({
  dataVersion: z.string().meta({ description: 'Match data version.' }),
  matchId: z.string().meta({ description: 'Match id.' }),
  participants: z.array(z.string()).meta({ description: 'A list of participant PUUIDs.' }),
})

export type MatchV5MetadataDto = z.infer<typeof MatchV5MetadataDtoSchema>

export const MatchV5ChallengesDtoSchema = z
  .object({
    '12AssistStreakCount': z.int32().exactOptional(),
    baronBuffGoldAdvantageOverThreshold: z.int32().exactOptional(),
    controlWardTimeCoverageInRiverOrEnemyHalf: z.float32().exactOptional(),
    earliestBaron: z.number().exactOptional(),
    earliestDragonTakedown: z.number().exactOptional(),
    earliestElderDragon: z.number().exactOptional(),
    earlyLaningPhaseGoldExpAdvantage: z.number().exactOptional(),
    fasterSupportQuestCompletion: z.union([z.literal(0), z.literal(1)]).exactOptional(),
    fastestLegendary: z.number().exactOptional(),
    hadAfkTeammate: z.union([z.literal(0), z.literal(1)]).exactOptional(),
    highestChampionDamage: z.int32().exactOptional(),
    highestCrowdControlScore: z.union([z.literal(0), z.literal(1)]).exactOptional(),
    highestWardKills: z.union([z.literal(0), z.literal(1)]).exactOptional(),
    junglerKillsEarlyJungle: z.int32().exactOptional(),
    killsOnLanersEarlyJungleAsJungler: z.int32().exactOptional(),
    laningPhaseGoldExpAdvantage: z.union([z.literal(0), z.literal(1)]).exactOptional(),
    legendaryCount: z.int32().exactOptional(),
    maxCsAdvantageOnLaneOpponent: z.float32().exactOptional(),
    maxLevelLeadLaneOpponent: z.int32().exactOptional(),
    mostWardsDestroyedOneSweeper: z.int32().exactOptional(),
    mythicItemUsed: z.int32().exactOptional(),
    playedChampSelectPosition: z.union([z.literal(0), z.literal(1)]).exactOptional(),
    soloTurretsLategame: z.int32().exactOptional(),
    takedownsFirst25Minutes: z.int32().exactOptional(),
    teleportTakedowns: z.int32().exactOptional(),
    thirdInhibitorDestroyedTime: z.number().exactOptional(),
    threeWardsOneSweeperCount: z.int32().exactOptional(),
    visionScoreAdvantageLaneOpponent: z.float32().exactOptional(),
    InfernalScalePickup: z.int32().exactOptional(),
    fistBumpParticipation: z.int32().exactOptional(),
    voidMonsterKill: z.int32().exactOptional(),
    abilityUses: z.int32().exactOptional(),
    acesBefore15Minutes: z.int32().exactOptional(),
    alliedJungleMonsterKills: z.float32().exactOptional(),
    baronTakedowns: z.int32().exactOptional(),
    blastConeOppositeOpponentCount: z.int32().exactOptional(),
    bountyGold: z.number().exactOptional(),
    buffsStolen: z.int32().exactOptional(),
    completeSupportQuestInTime: z.int32().exactOptional(),
    controlWardsPlaced: z.int32().exactOptional(),
    damagePerMinute: z.float32().exactOptional(),
    damageTakenOnTeamPercentage: z.float32().exactOptional(),
    dancedWithRiftHerald: z.int32().exactOptional(),
    deathsByEnemyChamps: z.int32().exactOptional(),
    dodgeSkillShotsSmallWindow: z.int32().exactOptional(),
    doubleAces: z.int32().exactOptional(),
    dragonTakedowns: z.int32().exactOptional(),
    legendaryItemUsed: z.array(z.int32()).exactOptional(),
    effectiveHealAndShielding: z.float32().exactOptional(),
    elderDragonKillsWithOpposingSoul: z.int32().exactOptional(),
    elderDragonMultikills: z.int32().exactOptional(),
    enemyChampionImmobilizations: z.int32().exactOptional(),
    enemyJungleMonsterKills: z.float32().exactOptional(),
    epicMonsterKillsNearEnemyJungler: z.int32().exactOptional(),
    epicMonsterKillsWithin30SecondsOfSpawn: z.int32().exactOptional(),
    epicMonsterSteals: z.int32().exactOptional(),
    epicMonsterStolenWithoutSmite: z.int32().exactOptional(),
    firstTurretKilled: z.number().exactOptional(),
    firstTurretKilledTime: z.float32().exactOptional(),
    flawlessAces: z.int32().exactOptional(),
    fullTeamTakedown: z.int32().exactOptional(),
    gameLength: z.float32().exactOptional(),
    getTakedownsInAllLanesEarlyJungleAsLaner: z.int32().exactOptional(),
    goldPerMinute: z.float32().exactOptional(),
    hadOpenNexus: z.int32().exactOptional(),
    immobilizeAndKillWithAlly: z.int32().exactOptional(),
    initialBuffCount: z.int32().exactOptional(),
    initialCrabCount: z.int32().exactOptional(),
    jungleCsBefore10Minutes: z.float32().exactOptional(),
    junglerTakedownsNearDamagedEpicMonster: z.int32().exactOptional(),
    kda: z.float32().exactOptional(),
    killAfterHiddenWithAlly: z.int32().exactOptional(),
    killedChampTookFullTeamDamageSurvived: z.int32().exactOptional(),
    killingSprees: z.int32().exactOptional(),
    killParticipation: z.float32().exactOptional(),
    killsNearEnemyTurret: z.int32().exactOptional(),
    killsOnOtherLanesEarlyJungleAsLaner: z.int32().exactOptional(),
    killsOnRecentlyHealedByAramPack: z.int32().exactOptional(),
    killsUnderOwnTurret: z.int32().exactOptional(),
    killsWithHelpFromEpicMonster: z.int32().exactOptional(),
    knockEnemyIntoTeamAndKill: z.int32().exactOptional(),
    kTurretsDestroyedBeforePlatesFall: z.int32().exactOptional(),
    landSkillShotsEarlyGame: z.int32().exactOptional(),
    laneMinionsFirst10Minutes: z.int32().exactOptional(),
    lostAnInhibitor: z.int32().exactOptional(),
    maxKillDeficit: z.int32().exactOptional(),
    mejaisFullStackInTime: z.int32().exactOptional(),
    moreEnemyJungleThanOpponent: z.float32().exactOptional(),
    multiKillOneSpell: z
      .int32()
      .meta({
        description:
          "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
      })
      .exactOptional(),
    multikills: z.int32().exactOptional(),
    multikillsAfterAggressiveFlash: z.int32().exactOptional(),
    multiTurretRiftHeraldCount: z.int32().exactOptional(),
    outerTurretExecutesBefore10Minutes: z.int32().exactOptional(),
    outnumberedKills: z.int32().exactOptional(),
    outnumberedNexusKill: z.int32().exactOptional(),
    perfectDragonSoulsTaken: z.int32().exactOptional(),
    perfectGame: z.int32().exactOptional(),
    pickKillWithAlly: z.int32().exactOptional(),
    poroExplosions: z.int32().exactOptional(),
    quickCleanse: z.int32().exactOptional(),
    quickFirstTurret: z.int32().exactOptional(),
    quickSoloKills: z.int32().exactOptional(),
    riftHeraldTakedowns: z.int32().exactOptional(),
    saveAllyFromDeath: z.int32().exactOptional(),
    scuttleCrabKills: z.int32().exactOptional(),
    shortestTimeToAceFromFirstTakedown: z.float32().exactOptional(),
    skillshotsDodged: z.int32().exactOptional(),
    skillshotsHit: z.int32().exactOptional(),
    snowballsHit: z.int32().exactOptional(),
    soloBaronKills: z.int32().exactOptional(),
    SWARM_DefeatAatrox: z.int32().exactOptional(),
    SWARM_DefeatBriar: z.int32().exactOptional(),
    SWARM_DefeatMiniBosses: z.int32().exactOptional(),
    SWARM_EvolveWeapon: z.int32().exactOptional(),
    SWARM_Have3Passives: z.int32().exactOptional(),
    SWARM_KillEnemy: z.int32().exactOptional(),
    SWARM_PickupGold: z.float32().exactOptional(),
    SWARM_ReachLevel50: z.int32().exactOptional(),
    SWARM_Survive15Min: z.int32().exactOptional(),
    SWARM_WinWith5EvolvedWeapons: z.int32().exactOptional(),
    soloKills: z.int32().exactOptional(),
    stealthWardsPlaced: z.int32().exactOptional(),
    survivedSingleDigitHpCount: z.int32().exactOptional(),
    survivedThreeImmobilizesInFight: z.int32().exactOptional(),
    takedownOnFirstTurret: z.int32().exactOptional(),
    takedowns: z.int32().exactOptional(),
    takedownsAfterGainingLevelAdvantage: z.int32().exactOptional(),
    takedownsBeforeJungleMinionSpawn: z.int32().exactOptional(),
    takedownsFirstXMinutes: z.int32().exactOptional(),
    takedownsInAlcove: z.int32().exactOptional(),
    takedownsInEnemyFountain: z.int32().exactOptional(),
    teamBaronKills: z.int32().exactOptional(),
    teamDamagePercentage: z.float32().exactOptional(),
    teamElderDragonKills: z.int32().exactOptional(),
    teamRiftHeraldKills: z.int32().exactOptional(),
    tookLargeDamageSurvived: z.int32().exactOptional(),
    turretPlatesTaken: z.int32().exactOptional(),
    turretsTakenWithRiftHerald: z
      .int32()
      .meta({
        description:
          'Any player who damages a tower that is destroyed within 30 seconds of a Rift Herald charge will receive credit. A player who does not damage the tower will not receive credit.',
      })
      .exactOptional(),
    turretTakedowns: z.int32().exactOptional(),
    twentyMinionsIn3SecondsCount: z.int32().exactOptional(),
    twoWardsOneSweeperCount: z.int32().exactOptional(),
    unseenRecalls: z.int32().exactOptional(),
    visionScorePerMinute: z.float32().exactOptional(),
    wardsGuarded: z.int32().exactOptional(),
    wardTakedowns: z.int32().exactOptional(),
    wardTakedownsBefore20M: z.int32().exactOptional(),
    HealFromMapSources: z.number().exactOptional(),
  })
  .meta({ description: 'Challenges DTO' })

export type MatchV5ChallengesDto = z.infer<typeof MatchV5ChallengesDtoSchema>

export const MatchV5MissionsDtoSchema = z
  .object({
    playerScore0: z.float32().exactOptional(),
    playerScore1: z.float32().exactOptional(),
    playerScore2: z.float32().exactOptional(),
    playerScore3: z.float32().exactOptional(),
    playerScore4: z.float32().exactOptional(),
    playerScore5: z.float32().exactOptional(),
    playerScore6: z.float32().exactOptional(),
    playerScore7: z.float32().exactOptional(),
    playerScore8: z.float32().exactOptional(),
    playerScore9: z.float32().exactOptional(),
    playerScore10: z.float32().exactOptional(),
    playerScore11: z.float32().exactOptional(),
  })
  .meta({ description: 'Missions DTO' })

export type MatchV5MissionsDto = z.infer<typeof MatchV5MissionsDtoSchema>

export const MatchV5PerkStatsDtoSchema = z.object({
  defense: z.int32(),
  flex: z.int32(),
  offense: z.int32(),
})

export type MatchV5PerkStatsDto = z.infer<typeof MatchV5PerkStatsDtoSchema>

export const MatchV5PerkStyleSelectionDtoSchema = z.object({
  perk: z.int32(),
  var1: z.int32(),
  var2: z.int32(),
  var3: z.int32(),
})

export type MatchV5PerkStyleSelectionDto = z.infer<typeof MatchV5PerkStyleSelectionDtoSchema>

export const MatchV5PerkStyleDtoSchema = z.object({
  description: z.string(),
  selections: z.array(MatchV5PerkStyleSelectionDtoSchema),
  style: z.int32(),
})

export type MatchV5PerkStyleDto = z.infer<typeof MatchV5PerkStyleDtoSchema>

export const MatchV5PerksDtoSchema = z.object({
  statPerks: MatchV5PerkStatsDtoSchema,
  styles: z.array(MatchV5PerkStyleDtoSchema),
})

export type MatchV5PerksDto = z.infer<typeof MatchV5PerksDtoSchema>

export const MatchV5ParticipantPlayerBehaviorDtoSchema = z.object({
  PlayerBehavior_IsHeroInCombat: z.int32().exactOptional(),
})

export type MatchV5ParticipantPlayerBehaviorDto = z.infer<
  typeof MatchV5ParticipantPlayerBehaviorDtoSchema
>

export const MatchV5ParticipantDtoSchema = z.object({
  allInPings: z.int32().meta({ description: 'Yellow crossed swords' }).exactOptional(),
  assistMePings: z.int32().meta({ description: 'Green flag' }).exactOptional(),
  assists: z.int32(),
  baronKills: z.int32(),
  bountyLevel: z.int32().exactOptional(),
  champExperience: z.int32(),
  champLevel: z.int32(),
  championId: z
    .int32()
    .meta({
      description:
        'Prior to patch 11.4, on Feb 18th, 2021, this field returned invalid championIds. We recommend determining the champion based on the championName field for matches played prior to patch 11.4.',
    }),
  championName: z.string(),
  commandPings: z.int32().meta({ description: 'Blue generic ping (ALT+click)' }).exactOptional(),
  championTransform: z
    .int32()
    .meta({
      description:
        "This field is currently only utilized for Kayn's transformations. (Legal values: 0 - None, 1 - Slayer, 2 - Assassin)",
    }),
  consumablesPurchased: z.int32(),
  challenges: MatchV5ChallengesDtoSchema.exactOptional(),
  damageDealtToBuildings: z.int32().exactOptional(),
  damageDealtToObjectives: z.int32(),
  damageDealtToTurrets: z.int32(),
  damageSelfMitigated: z.int32(),
  deaths: z.int32(),
  detectorWardsPlaced: z.int32(),
  doubleKills: z.int32(),
  dragonKills: z.int32(),
  eligibleForProgression: z.boolean().exactOptional(),
  enemyMissingPings: z.int32().meta({ description: 'Yellow questionmark' }).exactOptional(),
  enemyVisionPings: z.int32().meta({ description: 'Red eyeball' }).exactOptional(),
  firstBloodAssist: z.boolean(),
  firstBloodKill: z.boolean(),
  firstTowerAssist: z.boolean(),
  firstTowerKill: z.boolean(),
  gameEndedInEarlySurrender: z
    .boolean()
    .meta({
      description:
        "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
    }),
  gameEndedInSurrender: z.boolean(),
  holdPings: z.int32().exactOptional(),
  getBackPings: z
    .int32()
    .meta({ description: 'Yellow circle with horizontal line' })
    .exactOptional(),
  goldEarned: z.int32(),
  goldSpent: z.int32(),
  individualPosition: z
    .string()
    .meta({
      description:
        'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
    }),
  inhibitorKills: z.int32(),
  inhibitorTakedowns: z.int32().exactOptional(),
  inhibitorsLost: z.int32().exactOptional(),
  item0: z.int32(),
  item1: z.int32(),
  item2: z.int32(),
  item3: z.int32(),
  item4: z.int32(),
  item5: z.int32(),
  item6: z.int32(),
  itemsPurchased: z.int32(),
  killingSprees: z.int32(),
  kills: z.int32(),
  lane: z.string(),
  largestCriticalStrike: z.int32(),
  largestKillingSpree: z.int32(),
  largestMultiKill: z.int32(),
  longestTimeSpentLiving: z.int32(),
  magicDamageDealt: z.int32(),
  magicDamageDealtToChampions: z.int32(),
  magicDamageTaken: z.int32(),
  missions: MatchV5MissionsDtoSchema.exactOptional(),
  neutralMinionsKilled: z
    .int32()
    .meta({
      description:
        'neutralMinionsKilled = mNeutralMinionsKilled, which is incremented on kills of kPet and kJungleMonster',
    }),
  needVisionPings: z.int32().meta({ description: 'Green ward' }).exactOptional(),
  nexusKills: z.int32(),
  nexusTakedowns: z.int32().exactOptional(),
  nexusLost: z.int32().exactOptional(),
  objectivesStolen: z.int32(),
  objectivesStolenAssists: z.int32(),
  onMyWayPings: z.int32().meta({ description: 'Blue arrow pointing at ground' }).exactOptional(),
  participantId: z.int32(),
  playerScore0: z.float32().exactOptional(),
  playerScore1: z.float32().exactOptional(),
  playerScore2: z.float32().exactOptional(),
  playerScore3: z.float32().exactOptional(),
  playerScore4: z.float32().exactOptional(),
  playerScore5: z.float32().exactOptional(),
  playerScore6: z.float32().exactOptional(),
  playerScore7: z.float32().exactOptional(),
  playerScore8: z.float32().exactOptional(),
  playerScore9: z.float32().exactOptional(),
  playerScore10: z.float32().exactOptional(),
  playerScore11: z.float32().exactOptional(),
  pentaKills: z.int32(),
  perks: MatchV5PerksDtoSchema,
  physicalDamageDealt: z.int32(),
  physicalDamageDealtToChampions: z.int32(),
  physicalDamageTaken: z.int32(),
  placement: z.int32().exactOptional(),
  playerAugment1: z.int32().exactOptional(),
  playerAugment2: z.int32().exactOptional(),
  playerAugment3: z.int32().exactOptional(),
  playerAugment4: z.int32().exactOptional(),
  playerSubteamId: z.int32().exactOptional(),
  pushPings: z.int32().meta({ description: 'Green minion' }).exactOptional(),
  profileIcon: z.int32(),
  puuid: z.string(),
  quadraKills: z.int32(),
  riotIdGameName: z.string().exactOptional(),
  riotIdTagline: z.string().exactOptional(),
  role: z.string(),
  sightWardsBoughtInGame: z.int32(),
  spell1Casts: z.int32(),
  spell2Casts: z.int32(),
  spell3Casts: z.int32(),
  spell4Casts: z.int32(),
  subteamPlacement: z.int32().exactOptional(),
  summoner1Casts: z.int32(),
  summoner1Id: z.int32(),
  summoner2Casts: z.int32(),
  summoner2Id: z.int32(),
  summonerId: z.string(),
  summonerLevel: z.int32(),
  summonerName: z.string(),
  teamEarlySurrendered: z.boolean(),
  teamId: z.int32(),
  teamPosition: z
    .string()
    .meta({
      description:
        'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
    }),
  timeCCingOthers: z.int32(),
  timePlayed: z.int32(),
  totalAllyJungleMinionsKilled: z.int32().exactOptional(),
  totalDamageDealt: z.int32(),
  totalDamageDealtToChampions: z.int32(),
  totalDamageShieldedOnTeammates: z.int32(),
  totalDamageTaken: z.int32(),
  totalEnemyJungleMinionsKilled: z.int32().exactOptional(),
  totalHeal: z
    .int32()
    .meta({
      description:
        'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHeal is incremented by the amount of health received. This includes healing enemies, jungle monsters, yourself, etc',
    }),
  totalHealsOnTeammates: z
    .int32()
    .meta({
      description:
        'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHealsOnTeammates is incremented by the amount of health received.  This is post modified, so if you heal someone missing 5 health for 100 you will get +5 totalHealsOnTeammates',
    }),
  totalMinionsKilled: z
    .int32()
    .meta({
      description:
        'totalMillionsKilled = mMinionsKilled, which is only incremented on kills of kTeamMinion, kMeleeLaneMinion, kSuperLaneMinion, kRangedLaneMinion and kSiegeLaneMinion',
    }),
  totalTimeCCDealt: z.int32(),
  totalTimeSpentDead: z.int32(),
  totalUnitsHealed: z.int32(),
  tripleKills: z.int32(),
  trueDamageDealt: z.int32(),
  trueDamageDealtToChampions: z.int32(),
  trueDamageTaken: z.int32(),
  turretKills: z.int32(),
  turretTakedowns: z.int32().exactOptional(),
  turretsLost: z.int32().exactOptional(),
  unrealKills: z.int32(),
  visionScore: z.int32(),
  visionClearedPings: z.int32().exactOptional(),
  visionWardsBoughtInGame: z.int32(),
  wardsKilled: z.int32(),
  wardsPlaced: z.int32(),
  win: z.boolean(),
  baitPings: z.int32().exactOptional(),
  dangerPings: z
    .int32()
    .meta({ description: 'https://github.com/RiotGames/developer-relations/issues/870' })
    .exactOptional(),
  basicPings: z
    .int32()
    .meta({ description: 'https://github.com/RiotGames/developer-relations/issues/814' })
    .exactOptional(),
  playerAugment5: z.int32().exactOptional(),
  playerAugment6: z.int32().exactOptional(),
  riotIdName: z
    .string()
    .meta({
      description:
        'Deprecated, use `riotIdGameName`. This field name was briefly used instead of `riotIdGameName`, prior to patch 14.5.',
    })
    .exactOptional(),
  retreatPings: z
    .int32()
    .meta({ description: 'https://github.com/RiotGames/developer-relations/issues/814' })
    .exactOptional(),
  championSkinId: z.int32().exactOptional(),
  damageDealtToEpicMonsters: z.int32().exactOptional(),
  roleBoundItem: z.int32().exactOptional(),
  PlayerBehavior: MatchV5ParticipantPlayerBehaviorDtoSchema.meta({
    description:
      'https://github.com/RiotGames/developer-relations/issues/754#issuecomment-3940157820',
  }).exactOptional(),
  causedGameEndFromIGNBSurrender: z.boolean().exactOptional(),
  gameEndedInIGNBSurrender: z.boolean().exactOptional(),
  positionAssignedByMatchmaking: z.string().exactOptional(),
  selectedRolePreferences: z.string().exactOptional(),
  teamIGNBSurrendered: z.boolean().exactOptional(),
  wasPremadeWithIGNBGameEndCauser: z.boolean().exactOptional(),
  wasPremadeWithSevereTransgressor: z.boolean().exactOptional(),
  wasSevereTransgressor: z.boolean().exactOptional(),
})

export type MatchV5ParticipantDto = z.infer<typeof MatchV5ParticipantDtoSchema>

export const MatchV5BanDtoSchema = z.object({ championId: z.int32(), pickTurn: z.int32() })

export type MatchV5BanDto = z.infer<typeof MatchV5BanDtoSchema>

export const MatchV5ObjectiveDtoSchema = z.object({ first: z.boolean(), kills: z.int32() })

export type MatchV5ObjectiveDto = z.infer<typeof MatchV5ObjectiveDtoSchema>

export const MatchV5ObjectivesDtoSchema = z.object({
  baron: MatchV5ObjectiveDtoSchema,
  champion: MatchV5ObjectiveDtoSchema,
  dragon: MatchV5ObjectiveDtoSchema,
  horde: MatchV5ObjectiveDtoSchema.exactOptional(),
  inhibitor: MatchV5ObjectiveDtoSchema,
  riftHerald: MatchV5ObjectiveDtoSchema,
  tower: MatchV5ObjectiveDtoSchema,
  atakhan: MatchV5ObjectiveDtoSchema.exactOptional(),
})

export type MatchV5ObjectivesDto = z.infer<typeof MatchV5ObjectivesDtoSchema>

export const MatchV5FeatDtoSchema = z.object({ featState: z.int32().exactOptional() })

export type MatchV5FeatDto = z.infer<typeof MatchV5FeatDtoSchema>

export const MatchV5FeatsDtoSchema = z.object({
  EPIC_MONSTER_KILL: MatchV5FeatDtoSchema.exactOptional(),
  FIRST_BLOOD: MatchV5FeatDtoSchema.exactOptional(),
  FIRST_TURRET: MatchV5FeatDtoSchema.exactOptional(),
})

export type MatchV5FeatsDto = z.infer<typeof MatchV5FeatsDtoSchema>

export const MatchV5TeamDtoSchema = z.object({
  bans: z.array(MatchV5BanDtoSchema),
  objectives: MatchV5ObjectivesDtoSchema,
  teamId: z.int32(),
  win: z.boolean(),
  feats: MatchV5FeatsDtoSchema.exactOptional(),
})

export type MatchV5TeamDto = z.infer<typeof MatchV5TeamDtoSchema>

export const MatchV5InfoDtoSchema = z.object({
  endOfGameResult: z
    .string()
    .meta({ description: 'Refer to indicate if the game ended in termination.' })
    .exactOptional(),
  gameCreation: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Unix timestamp for when the game is created on the game server (i.e., the loading screen).',
    }),
  gameDuration: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        "Prior to patch 11.20, this field returns the game length in milliseconds calculated from gameEndTimestamp - gameStartTimestamp. Post patch 11.20, this field returns the max timePlayed of any participant in the game in seconds, which makes the behavior of this field consistent with that of match-v4. The best way to handling the change in this field is to treat the value as milliseconds if the gameEndTimestamp field isn't in the response and to treat the value as seconds if gameEndTimestamp is in the response.",
    }),
  gameEndTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Unix timestamp for when match ends on the game server. This timestamp can occasionally be significantly longer than when the match "ends". The most reliable way of determining the timestamp for the end of the match would be to add the max time played of any participant to the gameStartTimestamp. This field was added to match-v5 in patch 11.20 on Oct 5th, 2021.',
    })
    .exactOptional(),
  gameId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  gameMode: z.string().meta({ description: 'Refer to the Game Constants documentation.' }),
  gameName: z.string(),
  gameStartTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp for when match starts on the game server.' }),
  gameType: z.string(),
  gameVersion: z
    .string()
    .meta({
      description: 'The first two parts can be used to determine the patch a game was played on.',
    }),
  mapId: z.int32().meta({ description: 'Refer to the Game Constants documentation.' }),
  participants: z.array(MatchV5ParticipantDtoSchema),
  platformId: z.string().meta({ description: 'Platform where the match was played.' }),
  queueId: z.int32().meta({ description: 'Refer to the Game Constants documentation.' }),
  teams: z.array(MatchV5TeamDtoSchema),
  tournamentCode: z
    .string()
    .meta({
      description:
        'Tournament code used to generate the match. This field was added to match-v5 in patch 11.13 on June 23rd, 2021.',
    })
    .exactOptional(),
  gameModeMutators: z.array(z.string()).exactOptional(),
})

export type MatchV5InfoDto = z.infer<typeof MatchV5InfoDtoSchema>

export const MatchV5MatchDtoSchema = z.object({
  metadata: MatchV5MetadataDtoSchema.meta({ description: 'Match metadata.' }),
  info: MatchV5InfoDtoSchema.meta({ description: 'Match info.' }),
})

export type MatchV5MatchDto = z.infer<typeof MatchV5MatchDtoSchema>

export const MatchV5MetadataTimeLineDtoSchema = z.object({
  dataVersion: z.string().meta({ description: 'Match data version.' }),
  matchId: z.string().meta({ description: 'Match id.' }),
  participants: z.array(z.string()).meta({ description: 'A list of participant PUUIDs.' }),
})

export type MatchV5MetadataTimeLineDto = z.infer<typeof MatchV5MetadataTimeLineDtoSchema>

export const MatchV5ParticipantTimeLineDtoSchema = z.object({
  participantId: z.int32(),
  puuid: z.string(),
})

export type MatchV5ParticipantTimeLineDto = z.infer<typeof MatchV5ParticipantTimeLineDtoSchema>

export const MatchV5PositionDtoSchema = z.object({ x: z.int32(), y: z.int32() })

export type MatchV5PositionDto = z.infer<typeof MatchV5PositionDtoSchema>

export const MatchV5MatchTimelineVictimDamageSchema = z.object({
  basic: z.boolean(),
  magicDamage: z.int32(),
  name: z.string(),
  participantId: z.int32(),
  physicalDamage: z.int32(),
  spellName: z.string(),
  spellSlot: z.int32(),
  trueDamage: z.int32(),
  type: z.string(),
})

export type MatchV5MatchTimelineVictimDamage = z.infer<
  typeof MatchV5MatchTimelineVictimDamageSchema
>

export const MatchV5EventsTimeLineDtoSchema = z.object({
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  realTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: z.string(),
  itemId: z.int32().exactOptional(),
  participantId: z.int32().exactOptional(),
  levelUpType: z.string().exactOptional(),
  skillSlot: z.int32().exactOptional(),
  creatorId: z.int32().exactOptional(),
  wardType: z.string().exactOptional(),
  level: z.int32().exactOptional(),
  assistingParticipantIds: z.array(z.int32()).exactOptional(),
  bounty: z.int32().exactOptional(),
  killStreakLength: z.int32().exactOptional(),
  killerId: z.int32().exactOptional(),
  position: MatchV5PositionDtoSchema.exactOptional(),
  victimDamageDealt: z.array(MatchV5MatchTimelineVictimDamageSchema).exactOptional(),
  victimDamageReceived: z.array(MatchV5MatchTimelineVictimDamageSchema).exactOptional(),
  victimId: z.int32().exactOptional(),
  killType: z.string().exactOptional(),
  laneType: z.string().exactOptional(),
  teamId: z.int32().exactOptional(),
  multiKillLength: z.int32().exactOptional(),
  killerTeamId: z.int32().exactOptional(),
  monsterType: z.string().exactOptional(),
  monsterSubType: z.string().exactOptional(),
  buildingType: z.string().exactOptional(),
  towerType: z.string().exactOptional(),
  afterId: z.int32().exactOptional(),
  beforeId: z.int32().exactOptional(),
  goldGain: z.int32().exactOptional(),
  gameId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  winningTeam: z.int32().exactOptional(),
  transformType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  shutdownBounty: z.int32().exactOptional(),
  actualStartTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  featType: z.int32().exactOptional(),
  featValue: z.int32().exactOptional(),
  victimTeamfightDamageDealt: z.array(MatchV5MatchTimelineVictimDamageSchema).exactOptional(),
  victimTeamfightDamageReceived: z.array(MatchV5MatchTimelineVictimDamageSchema).exactOptional(),
})

export type MatchV5EventsTimeLineDto = z.infer<typeof MatchV5EventsTimeLineDtoSchema>

export const MatchV5ChampionStatsDtoSchema = z.object({
  abilityHaste: z.int32().exactOptional(),
  abilityPower: z.int32(),
  armor: z.int32(),
  armorPen: z.int32(),
  armorPenPercent: z.int32(),
  attackDamage: z.int32(),
  attackSpeed: z.int32(),
  bonusArmorPenPercent: z.int32(),
  bonusMagicPenPercent: z.int32(),
  ccReduction: z.int32(),
  cooldownReduction: z.int32(),
  health: z.int32(),
  healthMax: z.int32(),
  healthRegen: z.int32(),
  lifesteal: z.int32(),
  magicPen: z.int32(),
  magicPenPercent: z.int32(),
  magicResist: z.int32(),
  movementSpeed: z.int32(),
  omnivamp: z.int32().exactOptional(),
  physicalVamp: z.int32().exactOptional(),
  power: z.int32(),
  powerMax: z.int32(),
  powerRegen: z.int32(),
  spellVamp: z.int32(),
})

export type MatchV5ChampionStatsDto = z.infer<typeof MatchV5ChampionStatsDtoSchema>

export const MatchV5DamageStatsDtoSchema = z.object({
  magicDamageDone: z.int32(),
  magicDamageDoneToChampions: z.int32(),
  magicDamageTaken: z.int32(),
  physicalDamageDone: z.int32(),
  physicalDamageDoneToChampions: z.int32(),
  physicalDamageTaken: z.int32(),
  totalDamageDone: z.int32(),
  totalDamageDoneToChampions: z.int32(),
  totalDamageTaken: z.int32(),
  trueDamageDone: z.int32(),
  trueDamageDoneToChampions: z.int32(),
  trueDamageTaken: z.int32(),
})

export type MatchV5DamageStatsDto = z.infer<typeof MatchV5DamageStatsDtoSchema>

export const MatchV5ParticipantFrameDtoSchema = z.object({
  championStats: MatchV5ChampionStatsDtoSchema,
  currentGold: z.int32(),
  damageStats: MatchV5DamageStatsDtoSchema,
  goldPerSecond: z.int32(),
  jungleMinionsKilled: z.int32(),
  level: z.int32(),
  minionsKilled: z.int32(),
  participantId: z.int32(),
  position: MatchV5PositionDtoSchema,
  timeEnemySpentControlled: z.int32(),
  totalGold: z.int32(),
  xp: z.int32(),
})

export type MatchV5ParticipantFrameDto = z.infer<typeof MatchV5ParticipantFrameDtoSchema>

export const MatchV5FramesTimeLineDtoSchema = z.object({
  events: z.array(MatchV5EventsTimeLineDtoSchema),
  participantFrames: z.record(z.string(), MatchV5ParticipantFrameDtoSchema).exactOptional(),
  timestamp: z.int32(),
})

export type MatchV5FramesTimeLineDto = z.infer<typeof MatchV5FramesTimeLineDtoSchema>

export const MatchV5InfoTimeLineDtoSchema = z.object({
  endOfGameResult: z
    .string()
    .meta({ description: 'Refer to indicate if the game ended in termination.' })
    .exactOptional(),
  frameInterval: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  gameId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  participants: z.array(MatchV5ParticipantTimeLineDtoSchema).exactOptional(),
  frames: z.array(MatchV5FramesTimeLineDtoSchema),
})

export type MatchV5InfoTimeLineDto = z.infer<typeof MatchV5InfoTimeLineDtoSchema>

export const MatchV5TimelineDtoSchema = z.object({
  metadata: MatchV5MetadataTimeLineDtoSchema.meta({ description: 'Match metadata.' }),
  info: MatchV5InfoTimeLineDtoSchema.meta({ description: 'Match info.' }),
})

export type MatchV5TimelineDto = z.infer<typeof MatchV5TimelineDtoSchema>

export const MatchV5ParticipantFramesDtoSchema = z.object({
  '1-9': MatchV5ParticipantFrameDtoSchema.meta({
    description: 'Key value mapping for each participant',
  }),
})

export type MatchV5ParticipantFramesDto = z.infer<typeof MatchV5ParticipantFramesDtoSchema>

export const RiftboundContentV1CardStatsDTOSchema = z.object({
  energy: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  might: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  cost: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  power: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type RiftboundContentV1CardStatsDTO = z.infer<typeof RiftboundContentV1CardStatsDTOSchema>

export const RiftboundContentV1CardArtDTOSchema = z.object({
  thumbnailURL: z.string(),
  fullURL: z.string(),
  artist: z.string(),
})

export type RiftboundContentV1CardArtDTO = z.infer<typeof RiftboundContentV1CardArtDTOSchema>

export const RiftboundContentV1CardDTOSchema = z.object({
  id: z.string().meta({ description: 'Card ID' }),
  collectorNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  set: z.string(),
  name: z.string().meta({ description: 'Card Name' }),
  description: z.string(),
  type: z.string().meta({ description: 'Card Type' }),
  rarity: z.string(),
  faction: z.string(),
  stats: RiftboundContentV1CardStatsDTOSchema,
  art: RiftboundContentV1CardArtDTOSchema,
  flavorText: z.string(),
  tags: z.array(z.string()),
  subtitle: z.string(),
  effect: z.string().meta({ description: 'Optional field' }),
})

export type RiftboundContentV1CardDTO = z.infer<typeof RiftboundContentV1CardDTOSchema>

export const RiftboundContentV1SetDTOSchema = z.object({
  id: z.string().meta({ description: 'Set ID' }),
  name: z.string().meta({ description: 'Set Name' }),
  cards: z.array(RiftboundContentV1CardDTOSchema),
})

export type RiftboundContentV1SetDTO = z.infer<typeof RiftboundContentV1SetDTOSchema>

export const RiftboundContentV1RiftboundContentDTOSchema = z.object({
  game: z.string().meta({ description: 'Game Name' }),
  version: z.string().meta({ description: 'Content version' }),
  lastUpdated: z.string().meta({ description: 'ISO Timestamp of content last update' }),
  sets: z.array(RiftboundContentV1SetDTOSchema),
})

export type RiftboundContentV1RiftboundContentDTO = z.infer<
  typeof RiftboundContentV1RiftboundContentDTOSchema
>

export const SpectatorTftV5BannedChampionSchema = z.object({
  pickTurn: z.int32().meta({ description: 'The turn during which the champion was banned' }),
  championId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the banned champion' }),
  teamId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the team that banned the champion' }),
})

export type SpectatorTftV5BannedChampion = z.infer<typeof SpectatorTftV5BannedChampionSchema>

export const SpectatorTftV5ObserverSchema = z.object({
  encryptionKey: z
    .string()
    .meta({ description: 'Key used to decrypt the spectator grid game data for playback' }),
})

export type SpectatorTftV5Observer = z.infer<typeof SpectatorTftV5ObserverSchema>

export const SpectatorTftV5PerksSchema = z.object({
  perkIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'IDs of the perks/runes assigned.' }),
  perkStyle: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Primary runes path' }),
  perkSubStyle: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Secondary runes path' }),
})

export type SpectatorTftV5Perks = z.infer<typeof SpectatorTftV5PerksSchema>

export const SpectatorTftV5GameCustomizationObjectSchema = z.object({
  category: z.string().meta({ description: 'Category identifier for Game Customization' }),
  content: z.string().meta({ description: 'Game Customization content' }),
})

export type SpectatorTftV5GameCustomizationObject = z.infer<
  typeof SpectatorTftV5GameCustomizationObjectSchema
>

export const SpectatorTftV5CurrentGameParticipantSchema = z.object({
  championId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the champion played by this participant' }),
  perks: SpectatorTftV5PerksSchema.meta({
    description: 'Perks/Runes Reforged Information',
  }).exactOptional(),
  profileIconId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the profile icon used by this participant' }),
  teamId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "The team ID of this participant, indicating the participant's team" }),
  puuid: z
    .string()
    .meta({
      description: 'The encrypted puuid of this participant. null when the player is anonym.',
    })
    .exactOptional(),
  spell1Id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the first summoner spell used by this participant' }),
  spell2Id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the second summoner spell used by this participant' }),
  gameCustomizationObjects: z
    .array(SpectatorTftV5GameCustomizationObjectSchema)
    .meta({ description: 'List of Game Customizations' }),
  riotId: z.string().exactOptional(),
})

export type SpectatorTftV5CurrentGameParticipant = z.infer<
  typeof SpectatorTftV5CurrentGameParticipantSchema
>

export const SpectatorTftV5CurrentGameInfoSchema = z.object({
  gameId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the game' }),
  gameType: z.string().meta({ description: 'The game type' }),
  gameStartTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The game start time represented in epoch milliseconds' }),
  mapId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the map' }),
  gameLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The amount of time in seconds that has passed since the game started' }),
  platformId: z
    .string()
    .meta({ description: 'The ID of the platform on which the game is being played' }),
  gameMode: z.string().meta({ description: 'The game mode' }),
  bannedChampions: z
    .array(SpectatorTftV5BannedChampionSchema)
    .meta({ description: 'Banned champion information' }),
  gameQueueConfigId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The queue type (queue types are documented on the Game Constants page)' })
    .exactOptional(),
  observers: SpectatorTftV5ObserverSchema.meta({ description: 'The observer information' }),
  participants: z
    .array(SpectatorTftV5CurrentGameParticipantSchema)
    .meta({ description: 'The participant information' }),
})

export type SpectatorTftV5CurrentGameInfo = z.infer<typeof SpectatorTftV5CurrentGameInfoSchema>

export const SpectatorV5BannedChampionSchema = z.object({
  pickTurn: z.int32().meta({ description: 'The turn during which the champion was banned' }),
  championId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the banned champion' }),
  teamId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the team that banned the champion' }),
})

export type SpectatorV5BannedChampion = z.infer<typeof SpectatorV5BannedChampionSchema>

export const SpectatorV5ObserverSchema = z.object({
  encryptionKey: z
    .string()
    .meta({ description: 'Key used to decrypt the spectator grid game data for playback' }),
})

export type SpectatorV5Observer = z.infer<typeof SpectatorV5ObserverSchema>

export const SpectatorV5PerksSchema = z.object({
  perkIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'IDs of the perks/runes assigned.' }),
  perkStyle: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Primary runes path' }),
  perkSubStyle: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Secondary runes path' }),
})

export type SpectatorV5Perks = z.infer<typeof SpectatorV5PerksSchema>

export const SpectatorV5GameCustomizationObjectSchema = z.object({
  category: z.string().meta({ description: 'Category identifier for Game Customization' }),
  content: z.string().meta({ description: 'Game Customization content' }),
})

export type SpectatorV5GameCustomizationObject = z.infer<
  typeof SpectatorV5GameCustomizationObjectSchema
>

export const SpectatorV5CurrentGameParticipantSchema = z.object({
  championId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the champion played by this participant' }),
  perks: SpectatorV5PerksSchema.meta({
    description: 'Perks/Runes Reforged Information',
  }).exactOptional(),
  profileIconId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the profile icon used by this participant' }),
  bot: z
    .boolean()
    .meta({ description: 'Flag indicating whether or not this participant is a bot' }),
  teamId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "The team ID of this participant, indicating the participant's team" }),
  puuid: z
    .string()
    .meta({
      description: 'The encrypted puuid of this participant. null when the player is anonym.',
    })
    .exactOptional(),
  spell1Id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the first summoner spell used by this participant' }),
  spell2Id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the second summoner spell used by this participant' }),
  gameCustomizationObjects: z
    .array(SpectatorV5GameCustomizationObjectSchema)
    .meta({ description: 'List of Game Customizations' }),
  riotId: z.string().exactOptional(),
})

export type SpectatorV5CurrentGameParticipant = z.infer<
  typeof SpectatorV5CurrentGameParticipantSchema
>

export const SpectatorV5CurrentGameInfoSchema = z.object({
  gameId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the game' }),
  gameType: z.string().meta({ description: 'The game type' }),
  gameStartTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The game start time represented in epoch milliseconds' }),
  mapId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the map' }),
  gameLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The amount of time in seconds that has passed since the game started' }),
  platformId: z
    .string()
    .meta({ description: 'The ID of the platform on which the game is being played' }),
  gameMode: z.string().meta({ description: 'The game mode' }),
  bannedChampions: z
    .array(SpectatorV5BannedChampionSchema)
    .meta({ description: 'Banned champion information' }),
  gameQueueConfigId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The queue type (queue types are documented on the Game Constants page)' })
    .exactOptional(),
  observers: SpectatorV5ObserverSchema.meta({ description: 'The observer information' }),
  participants: z
    .array(SpectatorV5CurrentGameParticipantSchema)
    .meta({ description: 'The participant information' }),
})

export type SpectatorV5CurrentGameInfo = z.infer<typeof SpectatorV5CurrentGameInfoSchema>

export const SummonerV4SummonerDTOSchema = z
  .object({
    profileIconId: z
      .int32()
      .meta({ description: 'ID of the summoner icon associated with the summoner.' }),
    revisionDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
      }),
    puuid: z.string().meta({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
    summonerLevel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Summoner level associated with the summoner.' }),
    id: z
      .string()
      .meta({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      })
      .exactOptional(),
  })
  .meta({ description: 'represents a summoner' })

export type SummonerV4SummonerDTO = z.infer<typeof SummonerV4SummonerDTOSchema>

export const TftLeagueV1MiniSeriesDTOSchema = z.object({
  losses: z.int32(),
  progress: z.string(),
  target: z.int32(),
  wins: z.int32(),
})

export type TftLeagueV1MiniSeriesDTO = z.infer<typeof TftLeagueV1MiniSeriesDTOSchema>

export const TftLeagueV1LeagueEntryDTOSchema = z.object({
  puuid: z
    .string()
    .meta({
      description: 'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
    })
    .exactOptional(),
  leagueId: z
    .string()
    .meta({ description: 'Not included for the RANKED_TFT_TURBO queueType.' })
    .exactOptional(),
  queueType: z.string(),
  ratedTier: z
    .enum(['ORANGE', 'PURPLE', 'BLUE', 'GREEN', 'GRAY'])
    .meta({
      description:
        'Only included for the RANKED_TFT_TURBO queueType.\n             (Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)',
    })
    .exactOptional(),
  ratedRating: z
    .int32()
    .meta({ description: 'Only included for the RANKED_TFT_TURBO queueType.' })
    .exactOptional(),
  tier: z
    .string()
    .meta({ description: 'Not included for the RANKED_TFT_TURBO queueType.' })
    .exactOptional(),
  rank: z
    .string()
    .meta({
      description:
        "The player's division within a tier. Not included for the RANKED_TFT_TURBO queueType.",
    })
    .exactOptional(),
  leaguePoints: z
    .int32()
    .meta({ description: 'Not included for the RANKED_TFT_TURBO queueType.' })
    .exactOptional(),
  wins: z.int32().meta({ description: 'First placement.' }),
  losses: z.int32().meta({ description: 'Second through eighth placement.' }),
  hotStreak: z
    .boolean()
    .meta({ description: 'Not included for the RANKED_TFT_TURBO queueType.' })
    .exactOptional(),
  veteran: z
    .boolean()
    .meta({ description: 'Not included for the RANKED_TFT_TURBO queueType.' })
    .exactOptional(),
  freshBlood: z
    .boolean()
    .meta({ description: 'Not included for the RANKED_TFT_TURBO queueType.' })
    .exactOptional(),
  inactive: z
    .boolean()
    .meta({ description: 'Not included for the RANKED_TFT_TURBO queueType.' })
    .exactOptional(),
  miniSeries: TftLeagueV1MiniSeriesDTOSchema.meta({
    description: 'Not included for the RANKED_TFT_TURBO queueType.',
  }).exactOptional(),
})

export type TftLeagueV1LeagueEntryDTO = z.infer<typeof TftLeagueV1LeagueEntryDTOSchema>

export const TftLeagueV1LeagueItemDTOSchema = z.object({
  freshBlood: z.boolean(),
  wins: z.int32().meta({ description: 'First placement.' }),
  miniSeries: TftLeagueV1MiniSeriesDTOSchema.exactOptional(),
  inactive: z.boolean(),
  veteran: z.boolean(),
  hotStreak: z.boolean(),
  rank: z.string(),
  leaguePoints: z.int32(),
  losses: z.int32().meta({ description: 'Second through eighth placement.' }),
  puuid: z.string().meta({ description: "Player's encrypted puuid." }),
})

export type TftLeagueV1LeagueItemDTO = z.infer<typeof TftLeagueV1LeagueItemDTOSchema>

export const TftLeagueV1LeagueListDTOSchema = z.object({
  leagueId: z.string().exactOptional(),
  entries: z.array(TftLeagueV1LeagueItemDTOSchema),
  tier: z.string(),
  name: z.string().exactOptional(),
  queue: z.string().exactOptional(),
})

export type TftLeagueV1LeagueListDTO = z.infer<typeof TftLeagueV1LeagueListDTOSchema>

export const TftLeagueV1TopRatedLadderEntryDtoSchema = z.object({
  puuid: z.string().meta({ description: "Player's encrypted puuid." }),
  ratedTier: z
    .enum(['ORANGE', 'PURPLE', 'BLUE', 'GREEN', 'GRAY'])
    .meta({ description: '(Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)' }),
  ratedRating: z.int32(),
  wins: z.int32().meta({ description: 'First placement.' }),
  previousUpdateLadderPosition: z.int32(),
})

export type TftLeagueV1TopRatedLadderEntryDto = z.infer<
  typeof TftLeagueV1TopRatedLadderEntryDtoSchema
>

export const TftMatchV1MetadataDtoSchema = z.object({
  data_version: z.string().meta({ description: 'Match data version.' }),
  match_id: z.string().meta({ description: 'Match id.' }),
  participants: z.array(z.string()).meta({ description: 'A list of participant PUUIDs.' }),
})

export type TftMatchV1MetadataDto = z.infer<typeof TftMatchV1MetadataDtoSchema>

export const TftMatchV1CompanionDtoSchema = z.object({
  content_ID: z.string(),
  item_ID: z.int32(),
  skin_ID: z.int32(),
  species: z.string(),
})

export type TftMatchV1CompanionDto = z.infer<typeof TftMatchV1CompanionDtoSchema>

export const TftMatchV1TraitDtoSchema = z.object({
  name: z.string().meta({ description: 'Trait name.' }),
  num_units: z.int32().meta({ description: 'Number of units with this trait.' }),
  style: z
    .int32()
    .meta({
      description:
        'Current style for this trait. (0 = No style, 1 = Bronze, 2 = Silver, 3 = Gold, 4 = Chromatic)',
    })
    .exactOptional(),
  tier_current: z.int32().meta({ description: 'Current active tier for the trait.' }),
  tier_total: z.int32().meta({ description: 'Total tiers for the trait.' }).exactOptional(),
})

export type TftMatchV1TraitDto = z.infer<typeof TftMatchV1TraitDtoSchema>

export const TftMatchV1UnitDtoSchema = z.object({
  items: z
    .array(z.int32())
    .meta({
      description:
        "A list of the unit's items. Please refer to the Teamfight Tactics documentation for item ids.",
    })
    .exactOptional(),
  character_id: z
    .string()
    .meta({ description: 'This field was introduced in patch 9.22 with data_version 2.' }),
  itemNames: z.array(z.string()).exactOptional(),
  chosen: z
    .string()
    .meta({
      description:
        'If a unit is chosen as part of the Fates set mechanic, the chosen trait will be indicated by this field. Otherwise this field is excluded from the response.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Unit name. This field is often left blank.' }),
  rarity: z.int32().meta({ description: "Unit rarity. This doesn't equate to the unit cost." }),
  tier: z.int32().meta({ description: 'Unit tier.' }),
})

export type TftMatchV1UnitDto = z.infer<typeof TftMatchV1UnitDtoSchema>

export const TftMatchV1ParticipantMissionsDtoSchema = z.object({
  Assists: z.int32().exactOptional(),
  DamageDealt: z.int32().exactOptional(),
  DamageDealtToObjectives: z.int32().exactOptional(),
  DamageDealtToTurrets: z.int32().exactOptional(),
  DamageTaken: z.int32().exactOptional(),
  DoubleKills: z.int32().exactOptional(),
  GoldEarned: z.int32().exactOptional(),
  GoldSpent: z.int32().exactOptional(),
  InhibitorsDestroyed: z.int32().exactOptional(),
  Kills: z.int32().exactOptional(),
  LargestKillingSpree: z.int32().exactOptional(),
  LargestMultiKill: z.int32().exactOptional(),
  MagicDamageDealt: z.int32().exactOptional(),
  MagicDamageDealtToChampions: z.int32().exactOptional(),
  NeutralMinionsKilledTeamJungle: z.int32().exactOptional(),
  PhysicalDamageDealt: z.int32().exactOptional(),
  PhysicalDamageTaken: z.int32().exactOptional(),
  PlayerScore0: z.int32().exactOptional(),
  PlayerScore1: z.int32().exactOptional(),
  PlayerScore2: z.int32().exactOptional(),
  PlayerScore3: z.int32().exactOptional(),
  PlayerScore4: z.int32().exactOptional(),
  PlayerScore5: z.int32().exactOptional(),
  PlayerScore6: z.int32().exactOptional(),
  PlayerScore9: z.int32().exactOptional(),
  PlayerScore10: z.int32().exactOptional(),
  PlayerScore11: z.int32().exactOptional(),
  QuadraKills: z.int32().exactOptional(),
  Spell1Casts: z.int32().exactOptional(),
  Spell2Casts: z.int32().exactOptional(),
  Spell3Casts: z.int32().exactOptional(),
  Spell4Casts: z.int32().exactOptional(),
  SummonerSpell1Casts: z.int32().exactOptional(),
  TimeCCOthers: z.int32().exactOptional(),
  TotalMinionsKilled: z.int32().exactOptional(),
  TrueDamageDealtToChampions: z.int32().exactOptional(),
  UnrealKills: z.int32().exactOptional(),
  VisionScore: z.int32().exactOptional(),
  WardsKilled: z.int32().exactOptional(),
  Deaths: z.int32().exactOptional(),
  KillingSprees: z.int32().exactOptional(),
  MagicDamageTaken: z.int32().exactOptional(),
  PentaKills: z.int32().exactOptional(),
  PhysicalDamageDealtToChampions: z.int32().exactOptional(),
  TotalDamageDealtToChampions: z.int32().exactOptional(),
  TripleKills: z.int32().exactOptional(),
  TrueDamageDealt: z.int32().exactOptional(),
  TrueDamageTaken: z.int32().exactOptional(),
})

export type TftMatchV1ParticipantMissionsDto = z.infer<
  typeof TftMatchV1ParticipantMissionsDtoSchema
>

export const TftMatchV1ParticipantDtoSchema = z.object({
  companion: TftMatchV1CompanionDtoSchema.meta({ description: "Participant's companion." }),
  gold_left: z.int32().meta({ description: 'Gold left after participant was eliminated.' }),
  last_round: z
    .int32()
    .meta({
      description:
        'The round the participant was eliminated in. Note: If the player was eliminated in stage 2-1 their last_round would be 5.',
    }),
  level: z
    .int32()
    .meta({
      description: 'Participant Little Legend level. Note: This is not the number of active units.',
    }),
  placement: z.int32().meta({ description: 'Participant placement upon elimination.' }),
  players_eliminated: z
    .int32()
    .meta({ description: 'Number of players the participant eliminated.' }),
  puuid: z.string(),
  riotIdGameName: z.string().exactOptional(),
  riotIdTagline: z.string().exactOptional(),
  time_eliminated: z
    .float32()
    .meta({ description: 'The number of seconds before the participant was eliminated.' }),
  total_damage_to_players: z
    .int32()
    .meta({ description: 'Damage the participant dealt to other players.' }),
  traits: z
    .array(TftMatchV1TraitDtoSchema)
    .meta({ description: "A complete list of traits for the participant's active units." }),
  units: z
    .array(TftMatchV1UnitDtoSchema)
    .meta({ description: 'A list of active units for the participant.' }),
  win: z.boolean().exactOptional(),
  augments: z.array(z.string()).exactOptional(),
  partner_group_id: z.int32().exactOptional(),
  missions: TftMatchV1ParticipantMissionsDtoSchema.exactOptional(),
  skill_tree: z.record(z.string(), z.int32()).exactOptional(),
  pve_score: z.int32().exactOptional(),
  pve_wonrun: z.boolean().exactOptional(),
})

export type TftMatchV1ParticipantDto = z.infer<typeof TftMatchV1ParticipantDtoSchema>

export const TftMatchV1InfoDtoSchema = z.object({
  endOfGameResult: z.string().exactOptional(),
  gameCreation: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  gameId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  game_datetime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp.' }),
  game_length: z.float32().meta({ description: 'Game length in seconds.' }),
  game_version: z.string().meta({ description: 'Game client version.' }),
  game_variation: z
    .string()
    .meta({
      description: 'Deprecated. Game variation key. Game variations documented in TFT static data.',
    })
    .exactOptional(),
  mapId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  participants: z.array(TftMatchV1ParticipantDtoSchema),
  queue_id: z.int32().meta({ description: 'Please refer to the League of Legends documentation.' }),
  queueId: z
    .int32()
    .meta({ description: 'Please refer to the League of Legends documentation.' })
    .exactOptional(),
  tft_game_type: z.string().exactOptional(),
  tft_set_core_name: z.string().exactOptional(),
  tft_set_number: z.int32().meta({ description: 'Teamfight Tactics set number.' }),
})

export type TftMatchV1InfoDto = z.infer<typeof TftMatchV1InfoDtoSchema>

export const TftMatchV1MatchDtoSchema = z.object({
  metadata: TftMatchV1MetadataDtoSchema.meta({ description: 'Match metadata.' }),
  info: TftMatchV1InfoDtoSchema.meta({ description: 'Match info.' }),
})

export type TftMatchV1MatchDto = z.infer<typeof TftMatchV1MatchDtoSchema>

export const TftStatusV1ContentDtoSchema = z.object({ locale: z.string(), content: z.string() })

export type TftStatusV1ContentDto = z.infer<typeof TftStatusV1ContentDtoSchema>

export const TftStatusV1UpdateDtoSchema = z.object({
  id: z.int32(),
  author: z.string(),
  publish: z.boolean(),
  publish_locations: z
    .array(z.enum(['riotclient', 'riotstatus', 'game']))
    .meta({ description: '(Legal values: riotclient, riotstatus, game)' }),
  translations: z.array(TftStatusV1ContentDtoSchema),
  created_at: z.string(),
  updated_at: z.string(),
})

export type TftStatusV1UpdateDto = z.infer<typeof TftStatusV1UpdateDtoSchema>

export const TftStatusV1StatusDtoSchema = z.object({
  id: z.int32(),
  maintenance_status: z
    .enum(['scheduled', 'in_progress', 'complete'])
    .meta({ description: '(Legal values:  scheduled,  in_progress,  complete)' }),
  incident_severity: z
    .enum(['info', 'warning', 'critical'])
    .meta({ description: '(Legal values:  info,  warning,  critical)' }),
  titles: z.array(TftStatusV1ContentDtoSchema),
  updates: z.array(TftStatusV1UpdateDtoSchema),
  created_at: z.string(),
  archive_at: z.string(),
  updated_at: z.string(),
  platforms: z
    .array(z.enum(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch']))
    .meta({ description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' }),
})

export type TftStatusV1StatusDto = z.infer<typeof TftStatusV1StatusDtoSchema>

export const TftStatusV1PlatformDataDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  locales: z.array(z.string()),
  maintenances: z.array(TftStatusV1StatusDtoSchema),
  incidents: z.array(TftStatusV1StatusDtoSchema),
})

export type TftStatusV1PlatformDataDto = z.infer<typeof TftStatusV1PlatformDataDtoSchema>

export const TftSummonerV1SummonerDTOSchema = z
  .object({
    puuid: z.string().meta({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
    profileIconId: z
      .int32()
      .meta({ description: 'ID of the summoner icon associated with the summoner.' }),
    revisionDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
      }),
    summonerLevel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Summoner level associated with the summoner.' }),
    id: z
      .string()
      .meta({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      })
      .exactOptional(),
  })
  .meta({ description: 'represents a summoner' })

export type TftSummonerV1SummonerDTO = z.infer<typeof TftSummonerV1SummonerDTOSchema>

export const TournamentStubV5TournamentCodeParametersV5Schema = z.object({
  allowedParticipants: z
    .array(z.string())
    .meta({
      description:
        'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
    })
    .exactOptional(),
  metadata: z
    .string()
    .meta({
      description:
        'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
    })
    .exactOptional(),
  teamSize: z
    .int32()
    .min(1)
    .max(5)
    .meta({ description: 'The team size of the game. Valid values are 1-5.' }),
  pickType: z
    .enum(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT'])
    .meta({
      description:
        'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
    }),
  mapType: z
    .enum(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC'])
    .meta({
      description:
        'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
    }),
  spectatorType: z
    .enum(['NONE', 'LOBBYONLY', 'ALL'])
    .meta({
      description:
        'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
    }),
  enoughPlayers: z
    .boolean()
    .meta({ description: 'Checks if allowed participants are enough to make full teams.' }),
})

export type TournamentStubV5TournamentCodeParametersV5 = z.infer<
  typeof TournamentStubV5TournamentCodeParametersV5Schema
>

export const TournamentStubV5TournamentCodeV5DTOSchema = z.object({
  code: z.string().meta({ description: 'The tournament code.' }),
  lobbyName: z.string().meta({ description: 'The lobby name for the tournament code game.' }),
  metaData: z.string().meta({ description: 'The metadata for tournament code.' }),
  password: z.string().meta({ description: 'The password for the tournament code game.' }),
  teamSize: z.int32().meta({ description: 'The team size for the tournament code game.' }),
  providerId: z.int32().meta({ description: "The provider's ID." }),
  pickType: z.string().meta({ description: 'The pick mode for tournament code game.' }),
  tournamentId: z.int32().meta({ description: "The tournament's ID." }),
  id: z.int32().meta({ description: "The tournament code's ID." }),
  region: z
    .enum(['BR', 'EUNE', 'EUW', 'JP', 'LAN', 'LAS', 'NA', 'OCE', 'PBE', 'RU', 'TR', 'KR'])
    .meta({
      description:
        "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)",
    }),
  map: z.string().meta({ description: 'The game map for the tournament code game' }),
  participants: z
    .array(z.string())
    .meta({ description: 'The puuids of the participants (Encrypted)' }),
})

export type TournamentStubV5TournamentCodeV5DTO = z.infer<
  typeof TournamentStubV5TournamentCodeV5DTOSchema
>

export const TournamentStubV5LobbyEventV5DTOSchema = z.object({
  timestamp: z.string().meta({ description: 'Timestamp from the event' }),
  eventType: z.string().meta({ description: 'The type of event that was triggered' }),
  puuid: z.string().meta({ description: 'The puuid that triggered the event (Encrypted)' }),
})

export type TournamentStubV5LobbyEventV5DTO = z.infer<typeof TournamentStubV5LobbyEventV5DTOSchema>

export const TournamentStubV5LobbyEventV5DTOWrapperSchema = z.object({
  eventList: z.array(TournamentStubV5LobbyEventV5DTOSchema),
})

export type TournamentStubV5LobbyEventV5DTOWrapper = z.infer<
  typeof TournamentStubV5LobbyEventV5DTOWrapperSchema
>

export const TournamentStubV5ProviderRegistrationParametersV5Schema = z.object({
  region: z
    .enum(['BR', 'EUNE', 'EUW', 'JP', 'LAN', 'LAS', 'NA', 'OCE', 'PBE', 'RU', 'TR', 'KR'])
    .meta({
      description:
        'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)',
    }),
  url: z
    .string()
    .meta({
      description:
        "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
    }),
})

export type TournamentStubV5ProviderRegistrationParametersV5 = z.infer<
  typeof TournamentStubV5ProviderRegistrationParametersV5Schema
>

export const TournamentStubV5TournamentRegistrationParametersV5Schema = z.object({
  providerId: z
    .int32()
    .meta({
      description:
        'The provider ID to specify the regional registered provider data to associate this tournament.',
    }),
  name: z.string().meta({ description: 'The optional name of the tournament.' }).exactOptional(),
})

export type TournamentStubV5TournamentRegistrationParametersV5 = z.infer<
  typeof TournamentStubV5TournamentRegistrationParametersV5Schema
>

export const TournamentV5TournamentCodeParametersV5Schema = z.object({
  allowedParticipants: z
    .array(z.string())
    .meta({
      description:
        'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
    })
    .exactOptional(),
  metadata: z
    .string()
    .meta({
      description:
        'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
    })
    .exactOptional(),
  teamSize: z
    .int32()
    .min(1)
    .max(5)
    .meta({ description: 'The team size of the game. Valid values are 1-5.' }),
  pickType: z
    .enum(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT'])
    .meta({
      description:
        'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
    }),
  mapType: z
    .enum(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC'])
    .meta({
      description:
        'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
    }),
  spectatorType: z
    .enum(['NONE', 'LOBBYONLY', 'ALL'])
    .meta({
      description:
        'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
    }),
  enoughPlayers: z
    .boolean()
    .meta({ description: 'Checks if allowed participants are enough to make full teams.' }),
})

export type TournamentV5TournamentCodeParametersV5 = z.infer<
  typeof TournamentV5TournamentCodeParametersV5Schema
>

export const TournamentV5TournamentCodeV5DTOSchema = z.object({
  id: z.int32().meta({ description: "The tournament code's ID." }),
  providerId: z.int32().meta({ description: "The provider's ID." }),
  tournamentId: z.int32().meta({ description: "The tournament's ID." }),
  code: z.string().meta({ description: 'The tournament code.' }),
  region: z
    .enum([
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
    ])
    .meta({
      description:
        "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)",
    }),
  map: z.string().meta({ description: 'The game map for the tournament code game' }),
  teamSize: z.int32().meta({ description: 'The team size for the tournament code game.' }),
  spectators: z.string().meta({ description: 'The spectator mode for the tournament code game.' }),
  pickType: z.string().meta({ description: 'The pick mode for tournament code game.' }),
  lobbyName: z.string().meta({ description: 'The lobby name for the tournament code game.' }),
  password: z.string().meta({ description: 'The password for the tournament code game.' }),
  metaData: z.string().meta({ description: 'The metadata for tournament code.' }),
  participants: z
    .array(z.string())
    .meta({ description: 'The puuids of the participants (Encrypted)' }),
})

export type TournamentV5TournamentCodeV5DTO = z.infer<typeof TournamentV5TournamentCodeV5DTOSchema>

export const TournamentV5TournamentCodeUpdateParametersV5Schema = z.object({
  allowedParticipants: z
    .array(z.string())
    .meta({
      description:
        'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
    })
    .exactOptional(),
  pickType: z
    .enum(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT'])
    .meta({
      description:
        'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
    }),
  mapType: z
    .enum(['SUMMONERS_RIFT', 'HOWLING_ABYSS'])
    .meta({
      description: 'The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)',
    }),
  spectatorType: z
    .enum(['NONE', 'LOBBYONLY', 'ALL'])
    .meta({
      description: 'The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
    }),
})

export type TournamentV5TournamentCodeUpdateParametersV5 = z.infer<
  typeof TournamentV5TournamentCodeUpdateParametersV5Schema
>

export const TournamentV5TournamentTeamV5Schema = z.object({
  puuid: z.string().meta({ description: 'Player Unique UUID (Encrypted)' }),
})

export type TournamentV5TournamentTeamV5 = z.infer<typeof TournamentV5TournamentTeamV5Schema>

export const TournamentV5TournamentGamesV5Schema = z.object({
  startTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  winningTeam: z.array(TournamentV5TournamentTeamV5Schema),
  losingTeam: z.array(TournamentV5TournamentTeamV5Schema),
  shortCode: z.string().meta({ description: 'Tournament Code' }),
  metaData: z.string().meta({ description: 'Metadata for the TournamentCode' }).exactOptional(),
  gameId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  gameName: z.string(),
  gameType: z.string(),
  gameMap: z.int32().meta({ description: 'Game Map ID' }),
  gameMode: z.string(),
  region: z.string().meta({ description: 'Region of the game' }),
})

export type TournamentV5TournamentGamesV5 = z.infer<typeof TournamentV5TournamentGamesV5Schema>

export const TournamentV5LobbyEventV5DTOSchema = z.object({
  timestamp: z.string().meta({ description: 'Timestamp from the event' }),
  eventType: z.string().meta({ description: 'The type of event that was triggered' }),
  puuid: z.string().meta({ description: 'The puuid that triggered the event (Encrypted)' }),
})

export type TournamentV5LobbyEventV5DTO = z.infer<typeof TournamentV5LobbyEventV5DTOSchema>

export const TournamentV5LobbyEventV5DTOWrapperSchema = z.object({
  eventList: z.array(TournamentV5LobbyEventV5DTOSchema),
})

export type TournamentV5LobbyEventV5DTOWrapper = z.infer<
  typeof TournamentV5LobbyEventV5DTOWrapperSchema
>

export const TournamentV5ProviderRegistrationParametersV5Schema = z.object({
  region: z
    .enum([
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
    ])
    .meta({
      description:
        'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)',
    }),
  url: z
    .string()
    .meta({
      description:
        "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
    }),
})

export type TournamentV5ProviderRegistrationParametersV5 = z.infer<
  typeof TournamentV5ProviderRegistrationParametersV5Schema
>

export const TournamentV5TournamentRegistrationParametersV5Schema = z.object({
  providerId: z
    .int32()
    .meta({
      description:
        'The provider ID to specify the regional registered provider data to associate this tournament.',
    }),
  name: z.string().meta({ description: 'The optional name of the tournament.' }).exactOptional(),
})

export type TournamentV5TournamentRegistrationParametersV5 = z.infer<
  typeof TournamentV5TournamentRegistrationParametersV5Schema
>

export const ValConsoleMatchV1MatchInfoDtoSchema = z.object({
  matchId: z.string(),
  mapId: z.string(),
  gameLengthMillis: z.int32().exactOptional(),
  gameStartMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  provisioningFlowId: z.string(),
  isCompleted: z.boolean(),
  customGameName: z.string(),
  queueId: z.string(),
  gameMode: z.string(),
  isRanked: z.boolean(),
  seasonId: z.string(),
})

export type ValConsoleMatchV1MatchInfoDto = z.infer<typeof ValConsoleMatchV1MatchInfoDtoSchema>

export const ValConsoleMatchV1AbilityCastsDtoSchema = z.object({
  grenadeCasts: z.int32(),
  ability1Casts: z.int32(),
  ability2Casts: z.int32(),
  ultimateCasts: z.int32(),
})

export type ValConsoleMatchV1AbilityCastsDto = z.infer<
  typeof ValConsoleMatchV1AbilityCastsDtoSchema
>

export const ValConsoleMatchV1PlayerStatsDtoSchema = z.object({
  score: z.int32(),
  roundsPlayed: z.int32(),
  kills: z.int32(),
  deaths: z.int32(),
  assists: z.int32(),
  playtimeMillis: z.int32(),
  abilityCasts: ValConsoleMatchV1AbilityCastsDtoSchema.exactOptional(),
})

export type ValConsoleMatchV1PlayerStatsDto = z.infer<typeof ValConsoleMatchV1PlayerStatsDtoSchema>

export const ValConsoleMatchV1PlayerDtoSchema = z.object({
  puuid: z.string(),
  gameName: z.string(),
  tagLine: z.string(),
  teamId: z.string(),
  partyId: z.string(),
  characterId: z.string().exactOptional(),
  stats: ValConsoleMatchV1PlayerStatsDtoSchema.exactOptional(),
  competitiveTier: z.int32(),
  playerCard: z.string(),
  playerTitle: z.string(),
})

export type ValConsoleMatchV1PlayerDto = z.infer<typeof ValConsoleMatchV1PlayerDtoSchema>

export const ValConsoleMatchV1CoachDtoSchema = z.object({ puuid: z.string(), teamId: z.string() })

export type ValConsoleMatchV1CoachDto = z.infer<typeof ValConsoleMatchV1CoachDtoSchema>

export const ValConsoleMatchV1TeamDtoSchema = z.object({
  teamId: z
    .string()
    .meta({
      description:
        'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
    }),
  won: z.boolean(),
  roundsPlayed: z.int32(),
  roundsWon: z.int32(),
  numPoints: z.int32().meta({ description: 'Team points scored. Number of kills in deathmatch.' }),
})

export type ValConsoleMatchV1TeamDto = z.infer<typeof ValConsoleMatchV1TeamDtoSchema>

export const ValConsoleMatchV1LocationDtoSchema = z.object({ x: z.int32(), y: z.int32() })

export type ValConsoleMatchV1LocationDto = z.infer<typeof ValConsoleMatchV1LocationDtoSchema>

export const ValConsoleMatchV1PlayerLocationsDtoSchema = z.object({
  puuid: z.string(),
  viewRadians: z.float32(),
  location: ValConsoleMatchV1LocationDtoSchema,
})

export type ValConsoleMatchV1PlayerLocationsDto = z.infer<
  typeof ValConsoleMatchV1PlayerLocationsDtoSchema
>

export const ValConsoleMatchV1FinishingDamageDtoSchema = z.object({
  damageType: z.string(),
  damageItem: z.string(),
  isSecondaryFireMode: z.boolean(),
})

export type ValConsoleMatchV1FinishingDamageDto = z.infer<
  typeof ValConsoleMatchV1FinishingDamageDtoSchema
>

export const ValConsoleMatchV1KillDtoSchema = z.object({
  timeSinceGameStartMillis: z.int32(),
  timeSinceRoundStartMillis: z.int32(),
  killer: z.string().meta({ description: 'PUUID' }),
  victim: z.string().meta({ description: 'PUUID' }),
  victimLocation: ValConsoleMatchV1LocationDtoSchema,
  assistants: z.array(z.string()).meta({ description: 'List of PUUIDs' }),
  playerLocations: z.array(ValConsoleMatchV1PlayerLocationsDtoSchema),
  finishingDamage: ValConsoleMatchV1FinishingDamageDtoSchema,
})

export type ValConsoleMatchV1KillDto = z.infer<typeof ValConsoleMatchV1KillDtoSchema>

export const ValConsoleMatchV1DamageDtoSchema = z.object({
  receiver: z.string().meta({ description: 'PUUID' }),
  damage: z.int32(),
  legshots: z.int32(),
  bodyshots: z.int32(),
  headshots: z.int32(),
})

export type ValConsoleMatchV1DamageDto = z.infer<typeof ValConsoleMatchV1DamageDtoSchema>

export const ValConsoleMatchV1EconomyDtoSchema = z.object({
  loadoutValue: z.int32(),
  weapon: z.string(),
  armor: z.string(),
  remaining: z.int32(),
  spent: z.int32(),
})

export type ValConsoleMatchV1EconomyDto = z.infer<typeof ValConsoleMatchV1EconomyDtoSchema>

export const ValConsoleMatchV1AbilityDtoSchema = z.object({
  grenadeEffects: z.string().exactOptional(),
  ability1Effects: z.string().exactOptional(),
  ability2Effects: z.string().exactOptional(),
  ultimateEffects: z.string().exactOptional(),
})

export type ValConsoleMatchV1AbilityDto = z.infer<typeof ValConsoleMatchV1AbilityDtoSchema>

export const ValConsoleMatchV1PlayerRoundStatsDtoSchema = z.object({
  puuid: z.string(),
  kills: z.array(ValConsoleMatchV1KillDtoSchema),
  damage: z.array(ValConsoleMatchV1DamageDtoSchema),
  score: z.int32(),
  economy: ValConsoleMatchV1EconomyDtoSchema,
  ability: ValConsoleMatchV1AbilityDtoSchema,
})

export type ValConsoleMatchV1PlayerRoundStatsDto = z.infer<
  typeof ValConsoleMatchV1PlayerRoundStatsDtoSchema
>

export const ValConsoleMatchV1RoundResultDtoSchema = z.object({
  roundNum: z.int32(),
  roundResult: z.string(),
  roundCeremony: z.string(),
  winningTeam: z.string(),
  bombPlanter: z.string().meta({ description: 'PUUID of player' }).exactOptional(),
  bombDefuser: z.string().meta({ description: 'PUUID of player' }).exactOptional(),
  plantRoundTime: z.int32(),
  plantPlayerLocations: z.array(ValConsoleMatchV1PlayerLocationsDtoSchema).exactOptional(),
  plantLocation: ValConsoleMatchV1LocationDtoSchema,
  plantSite: z.string(),
  defuseRoundTime: z.int32(),
  defusePlayerLocations: z.array(ValConsoleMatchV1PlayerLocationsDtoSchema).exactOptional(),
  defuseLocation: ValConsoleMatchV1LocationDtoSchema,
  playerStats: z.array(ValConsoleMatchV1PlayerRoundStatsDtoSchema),
  roundResultCode: z.string(),
})

export type ValConsoleMatchV1RoundResultDto = z.infer<typeof ValConsoleMatchV1RoundResultDtoSchema>

export const ValConsoleMatchV1MatchDtoSchema = z.object({
  matchInfo: ValConsoleMatchV1MatchInfoDtoSchema,
  players: z.array(ValConsoleMatchV1PlayerDtoSchema),
  coaches: z.array(ValConsoleMatchV1CoachDtoSchema),
  teams: z.array(ValConsoleMatchV1TeamDtoSchema).exactOptional(),
  roundResults: z.array(ValConsoleMatchV1RoundResultDtoSchema).exactOptional(),
})

export type ValConsoleMatchV1MatchDto = z.infer<typeof ValConsoleMatchV1MatchDtoSchema>

export const ValConsoleMatchV1MatchlistEntryDtoSchema = z.object({
  matchId: z.string(),
  gameStartTimeMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  queueId: z.string(),
})

export type ValConsoleMatchV1MatchlistEntryDto = z.infer<
  typeof ValConsoleMatchV1MatchlistEntryDtoSchema
>

export const ValConsoleMatchV1MatchlistDtoSchema = z.object({
  puuid: z.string(),
  history: z.array(ValConsoleMatchV1MatchlistEntryDtoSchema),
})

export type ValConsoleMatchV1MatchlistDto = z.infer<typeof ValConsoleMatchV1MatchlistDtoSchema>

export const ValConsoleMatchV1RecentMatchesDtoSchema = z.object({
  currentTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  matchIds: z.array(z.string()).meta({ description: 'A list of recent match ids.' }),
})

export type ValConsoleMatchV1RecentMatchesDto = z.infer<
  typeof ValConsoleMatchV1RecentMatchesDtoSchema
>

export const ValConsoleRankedV1PlayerDtoSchema = z.object({
  puuid: z
    .string()
    .meta({ description: 'This field may be omitted if the player has been anonymized.' })
    .exactOptional(),
  gameName: z
    .string()
    .meta({ description: 'This field may be omitted if the player has been anonymized.' })
    .exactOptional(),
  tagLine: z
    .string()
    .meta({ description: 'This field may be omitted if the player has been anonymized.' })
    .exactOptional(),
  leaderboardRank: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  rankedRating: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  numberOfWins: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type ValConsoleRankedV1PlayerDto = z.infer<typeof ValConsoleRankedV1PlayerDtoSchema>

export const ValConsoleRankedV1TierDtoSchema = z.object({}).meta({ description: 'UNKNOWN TYPE.' })

export type ValConsoleRankedV1TierDto = z.infer<typeof ValConsoleRankedV1TierDtoSchema>

export const ValConsoleRankedV1LeaderboardDtoSchema = z.object({
  actId: z
    .string()
    .meta({
      description:
        'The act id for the given leaderboard. Act ids can be found using the val-content API.',
    }),
  totalPlayers: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The total number of players in the leaderboard.' }),
  query: z.string().exactOptional(),
  shard: z.string().meta({ description: 'The shard for the given leaderboard.' }),
  players: z.array(ValConsoleRankedV1PlayerDtoSchema),
  tierDetails: z.array(ValConsoleRankedV1TierDtoSchema).exactOptional(),
})

export type ValConsoleRankedV1LeaderboardDto = z.infer<
  typeof ValConsoleRankedV1LeaderboardDtoSchema
>

export const ValContentV1LocalizedNamesDtoSchema = z.object({
  'ar-AE': z.string(),
  'de-DE': z.string(),
  'en-GB': z.string().exactOptional(),
  'en-US': z.string(),
  'es-ES': z.string(),
  'es-MX': z.string(),
  'fr-FR': z.string(),
  'id-ID': z.string(),
  'it-IT': z.string(),
  'ja-JP': z.string(),
  'ko-KR': z.string(),
  'pl-PL': z.string(),
  'pt-BR': z.string(),
  'ru-RU': z.string(),
  'th-TH': z.string(),
  'tr-TR': z.string(),
  'vi-VN': z.string(),
  'zh-CN': z.string(),
  'zh-TW': z.string(),
})

export type ValContentV1LocalizedNamesDto = z.infer<typeof ValContentV1LocalizedNamesDtoSchema>

export const ValContentV1ContentItemDtoSchema = z.object({
  name: z.string(),
  localizedNames: ValContentV1LocalizedNamesDtoSchema.meta({
    description: 'This field is excluded from the response when a locale is set',
  }).exactOptional(),
  id: z.string(),
  assetName: z.string(),
  assetPath: z
    .string()
    .meta({
      description:
        'This field is only included for maps and game modes. These values are used in the match response.',
    })
    .exactOptional(),
})

export type ValContentV1ContentItemDto = z.infer<typeof ValContentV1ContentItemDtoSchema>

export const ValContentV1ActDtoSchema = z.object({
  name: z.string(),
  localizedNames: ValContentV1LocalizedNamesDtoSchema.meta({
    description: 'This field is excluded from the response when a locale is set',
  }).exactOptional(),
  id: z.string(),
  isActive: z.boolean(),
  parentId: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ValContentV1ActDto = z.infer<typeof ValContentV1ActDtoSchema>

export const ValContentV1ContentDtoSchema = z.object({
  version: z.string(),
  characters: z.array(ValContentV1ContentItemDtoSchema),
  maps: z.array(ValContentV1ContentItemDtoSchema),
  chromas: z.array(ValContentV1ContentItemDtoSchema),
  skins: z.array(ValContentV1ContentItemDtoSchema),
  skinLevels: z.array(ValContentV1ContentItemDtoSchema),
  equips: z.array(ValContentV1ContentItemDtoSchema),
  gameModes: z.array(ValContentV1ContentItemDtoSchema),
  sprays: z.array(ValContentV1ContentItemDtoSchema),
  sprayLevels: z.array(ValContentV1ContentItemDtoSchema),
  charms: z.array(ValContentV1ContentItemDtoSchema),
  charmLevels: z.array(ValContentV1ContentItemDtoSchema),
  playerCards: z.array(ValContentV1ContentItemDtoSchema),
  playerTitles: z.array(ValContentV1ContentItemDtoSchema),
  acts: z.array(ValContentV1ActDtoSchema),
  ceremonies: z.array(ValContentV1ContentItemDtoSchema).exactOptional(),
  totems: z.array(ValContentV1ContentItemDtoSchema).exactOptional(),
})

export type ValContentV1ContentDto = z.infer<typeof ValContentV1ContentDtoSchema>

export const ValMatchV1MatchInfoDtoSchema = z.object({
  matchId: z.string(),
  mapId: z.string(),
  gameVersion: z.string(),
  gameLengthMillis: z.int32().exactOptional(),
  region: z.string(),
  gameStartMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  provisioningFlowId: z.string(),
  isCompleted: z.boolean(),
  customGameName: z.string(),
  queueId: z.string(),
  gameMode: z.string(),
  isRanked: z.boolean(),
  seasonId: z.string(),
  premierMatchInfo: z.object({}),
})

export type ValMatchV1MatchInfoDto = z.infer<typeof ValMatchV1MatchInfoDtoSchema>

export const ValMatchV1AbilityCastsDtoSchema = z.object({
  grenadeCasts: z.int32(),
  ability1Casts: z.int32(),
  ability2Casts: z.int32(),
  ultimateCasts: z.int32(),
})

export type ValMatchV1AbilityCastsDto = z.infer<typeof ValMatchV1AbilityCastsDtoSchema>

export const ValMatchV1PlayerStatsDtoSchema = z.object({
  score: z.int32(),
  roundsPlayed: z.int32(),
  kills: z.int32(),
  deaths: z.int32(),
  assists: z.int32(),
  playtimeMillis: z.int32(),
  abilityCasts: ValMatchV1AbilityCastsDtoSchema.exactOptional(),
})

export type ValMatchV1PlayerStatsDto = z.infer<typeof ValMatchV1PlayerStatsDtoSchema>

export const ValMatchV1PlayerDtoSchema = z.object({
  puuid: z.string(),
  gameName: z.string(),
  tagLine: z.string(),
  teamId: z.string(),
  partyId: z.string(),
  characterId: z.string().exactOptional(),
  stats: ValMatchV1PlayerStatsDtoSchema.exactOptional(),
  competitiveTier: z.int32(),
  isObserver: z.boolean(),
  playerCard: z.string(),
  playerTitle: z.string(),
  accountLevel: z.int32(),
})

export type ValMatchV1PlayerDto = z.infer<typeof ValMatchV1PlayerDtoSchema>

export const ValMatchV1CoachDtoSchema = z.object({ puuid: z.string(), teamId: z.string() })

export type ValMatchV1CoachDto = z.infer<typeof ValMatchV1CoachDtoSchema>

export const ValMatchV1TeamDtoSchema = z.object({
  teamId: z
    .string()
    .meta({
      description:
        'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
    }),
  won: z.boolean(),
  roundsPlayed: z.int32(),
  roundsWon: z.int32(),
  numPoints: z.int32().meta({ description: 'Team points scored. Number of kills in deathmatch.' }),
})

export type ValMatchV1TeamDto = z.infer<typeof ValMatchV1TeamDtoSchema>

export const ValMatchV1LocationDtoSchema = z.object({ x: z.int32(), y: z.int32() })

export type ValMatchV1LocationDto = z.infer<typeof ValMatchV1LocationDtoSchema>

export const ValMatchV1PlayerLocationsDtoSchema = z.object({
  puuid: z.string(),
  viewRadians: z.float32(),
  location: ValMatchV1LocationDtoSchema,
})

export type ValMatchV1PlayerLocationsDto = z.infer<typeof ValMatchV1PlayerLocationsDtoSchema>

export const ValMatchV1FinishingDamageDtoSchema = z.object({
  damageType: z.string(),
  damageItem: z.string(),
  isSecondaryFireMode: z.boolean(),
})

export type ValMatchV1FinishingDamageDto = z.infer<typeof ValMatchV1FinishingDamageDtoSchema>

export const ValMatchV1KillDtoSchema = z.object({
  timeSinceGameStartMillis: z.int32(),
  timeSinceRoundStartMillis: z.int32(),
  killer: z.string().meta({ description: 'PUUID' }),
  victim: z.string().meta({ description: 'PUUID' }),
  victimLocation: ValMatchV1LocationDtoSchema,
  assistants: z.array(z.string()).meta({ description: 'List of PUUIDs' }),
  playerLocations: z.array(ValMatchV1PlayerLocationsDtoSchema),
  finishingDamage: ValMatchV1FinishingDamageDtoSchema,
})

export type ValMatchV1KillDto = z.infer<typeof ValMatchV1KillDtoSchema>

export const ValMatchV1DamageDtoSchema = z.object({
  receiver: z.string().meta({ description: 'PUUID' }),
  damage: z.int32(),
  legshots: z.int32(),
  bodyshots: z.int32(),
  headshots: z.int32(),
})

export type ValMatchV1DamageDto = z.infer<typeof ValMatchV1DamageDtoSchema>

export const ValMatchV1EconomyDtoSchema = z.object({
  loadoutValue: z.int32(),
  weapon: z.string(),
  armor: z.string(),
  remaining: z.int32(),
  spent: z.int32(),
})

export type ValMatchV1EconomyDto = z.infer<typeof ValMatchV1EconomyDtoSchema>

export const ValMatchV1AbilityDtoSchema = z.object({
  grenadeEffects: z.string().exactOptional(),
  ability1Effects: z.string().exactOptional(),
  ability2Effects: z.string().exactOptional(),
  ultimateEffects: z.string().exactOptional(),
})

export type ValMatchV1AbilityDto = z.infer<typeof ValMatchV1AbilityDtoSchema>

export const ValMatchV1PlayerRoundStatsDtoSchema = z.object({
  puuid: z.string(),
  kills: z.array(ValMatchV1KillDtoSchema),
  damage: z.array(ValMatchV1DamageDtoSchema),
  score: z.int32(),
  economy: ValMatchV1EconomyDtoSchema,
  ability: ValMatchV1AbilityDtoSchema,
})

export type ValMatchV1PlayerRoundStatsDto = z.infer<typeof ValMatchV1PlayerRoundStatsDtoSchema>

export const ValMatchV1RoundResultDtoSchema = z.object({
  roundNum: z.int32(),
  roundResult: z.string(),
  roundCeremony: z.string(),
  winningTeam: z.string(),
  winningTeamRole: z.string(),
  bombPlanter: z.string().meta({ description: 'PUUID of player' }).exactOptional(),
  bombDefuser: z.string().meta({ description: 'PUUID of player' }).exactOptional(),
  plantRoundTime: z.int32(),
  plantPlayerLocations: z.array(ValMatchV1PlayerLocationsDtoSchema).exactOptional(),
  plantLocation: ValMatchV1LocationDtoSchema,
  plantSite: z.string(),
  defuseRoundTime: z.int32(),
  defusePlayerLocations: z.array(ValMatchV1PlayerLocationsDtoSchema).exactOptional(),
  defuseLocation: ValMatchV1LocationDtoSchema,
  playerStats: z.array(ValMatchV1PlayerRoundStatsDtoSchema),
  roundResultCode: z.string(),
})

export type ValMatchV1RoundResultDto = z.infer<typeof ValMatchV1RoundResultDtoSchema>

export const ValMatchV1MatchDtoSchema = z.object({
  matchInfo: ValMatchV1MatchInfoDtoSchema,
  players: z.array(ValMatchV1PlayerDtoSchema),
  coaches: z.array(ValMatchV1CoachDtoSchema),
  teams: z.array(ValMatchV1TeamDtoSchema).exactOptional(),
  roundResults: z.array(ValMatchV1RoundResultDtoSchema).exactOptional(),
})

export type ValMatchV1MatchDto = z.infer<typeof ValMatchV1MatchDtoSchema>

export const ValMatchV1MatchlistEntryDtoSchema = z.object({
  matchId: z.string(),
  gameStartTimeMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  queueId: z.string(),
})

export type ValMatchV1MatchlistEntryDto = z.infer<typeof ValMatchV1MatchlistEntryDtoSchema>

export const ValMatchV1MatchlistDtoSchema = z.object({
  puuid: z.string(),
  history: z.array(ValMatchV1MatchlistEntryDtoSchema),
})

export type ValMatchV1MatchlistDto = z.infer<typeof ValMatchV1MatchlistDtoSchema>

export const ValMatchV1RecentMatchesDtoSchema = z.object({
  currentTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  matchIds: z.array(z.string()).meta({ description: 'A list of recent match ids.' }),
})

export type ValMatchV1RecentMatchesDto = z.infer<typeof ValMatchV1RecentMatchesDtoSchema>

export const ValRankedV1PlayerDtoSchema = z.object({
  puuid: z
    .string()
    .meta({ description: 'This field may be omitted if the player has been anonymized.' })
    .exactOptional(),
  gameName: z
    .string()
    .meta({ description: 'This field may be omitted if the player has been anonymized.' })
    .exactOptional(),
  tagLine: z
    .string()
    .meta({ description: 'This field may be omitted if the player has been anonymized.' })
    .exactOptional(),
  leaderboardRank: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  rankedRating: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  numberOfWins: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  competitiveTier: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  prefix: z.string().exactOptional(),
  premierRosterType: z.string(),
})

export type ValRankedV1PlayerDto = z.infer<typeof ValRankedV1PlayerDtoSchema>

export const ValRankedV1TierDetailDtoSchema = z.object({
  rankedRatingThreshold: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  startingPage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  startingIndex: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type ValRankedV1TierDetailDto = z.infer<typeof ValRankedV1TierDetailDtoSchema>

export const ValRankedV1LeaderboardDtoSchema = z.object({
  shard: z.string().meta({ description: 'The shard for the given leaderboard.' }),
  actId: z
    .string()
    .meta({
      description:
        'The act id for the given leaderboard. Act ids can be found using the val-content API.',
    }),
  totalPlayers: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The total number of players in the leaderboard.' }),
  players: z.array(ValRankedV1PlayerDtoSchema),
  immortalStartingPage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  immortalStartingIndex: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  topTierRRThreshold: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  tierDetails: z.record(z.string(), ValRankedV1TierDetailDtoSchema).exactOptional(),
  startIndex: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  query: z.string().exactOptional(),
})

export type ValRankedV1LeaderboardDto = z.infer<typeof ValRankedV1LeaderboardDtoSchema>

export const ValStatusV1ContentDtoSchema = z.object({ locale: z.string(), content: z.string() })

export type ValStatusV1ContentDto = z.infer<typeof ValStatusV1ContentDtoSchema>

export const ValStatusV1UpdateDtoSchema = z.object({
  id: z.int32(),
  author: z.string(),
  publish: z.boolean(),
  publish_locations: z
    .array(z.enum(['riotclient', 'riotstatus', 'game']))
    .meta({ description: '(Legal values: riotclient, riotstatus, game)' }),
  translations: z.array(ValStatusV1ContentDtoSchema),
  created_at: z.string(),
  updated_at: z.string(),
})

export type ValStatusV1UpdateDto = z.infer<typeof ValStatusV1UpdateDtoSchema>

export const ValStatusV1StatusDtoSchema = z.object({
  id: z.int32(),
  maintenance_status: z
    .enum(['scheduled', 'in_progress', 'complete'])
    .meta({ description: '(Legal values:  scheduled,  in_progress,  complete)' }),
  incident_severity: z
    .enum(['info', 'warning', 'critical'])
    .meta({ description: '(Legal values:  info,  warning,  critical)' }),
  titles: z.array(ValStatusV1ContentDtoSchema),
  updates: z.array(ValStatusV1UpdateDtoSchema),
  created_at: z.string(),
  archive_at: z.string(),
  updated_at: z.string(),
  platforms: z
    .array(z.enum(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch']))
    .meta({ description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' }),
})

export type ValStatusV1StatusDto = z.infer<typeof ValStatusV1StatusDtoSchema>

export const ValStatusV1PlatformDataDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  locales: z.array(z.string()),
  maintenances: z.array(ValStatusV1StatusDtoSchema),
  incidents: z.array(ValStatusV1StatusDtoSchema),
})

export type ValStatusV1PlatformDataDto = z.infer<typeof ValStatusV1PlatformDataDtoSchema>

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
  param: z.object({ puuid: z.string() }),
  response: AccountV1AccountDtoSchema,
})

export const getRiotAccountV1AccountsByRiotIdGameNameTagLineHandler = defineHandler({
  param: z.object({ tagLine: z.string(), gameName: z.string() }),
  response: AccountV1AccountDtoSchema,
})

export const getRiotAccountV1AccountsMeHandler = defineHandler({
  response: AccountV1AccountDtoSchema,
})

export const getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidHandler = defineHandler({
  param: z.object({ game: z.enum(['val', 'lor', '2xko']), puuid: z.string() }),
  response: AccountV1ActiveShardDtoSchema,
})

export const getRiotAccountV1RegionByGameGameByPuuidPuuidHandler = defineHandler({
  param: z.object({ puuid: z.string(), game: z.enum(['lol', 'tft']) }),
  response: AccountV1AccountRegionDTOSchema,
})

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: z.object({ encryptedPUUID: z.string() }),
  response: z.array(ChampionMasteryV4ChampionMasteryDtoSchema),
})

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdHandler =
  defineHandler({
    param: z.object({
      encryptedPUUID: z.string(),
      championId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: ChampionMasteryV4ChampionMasteryDtoSchema,
  })

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopHandler =
  defineHandler({
    param: z.object({ encryptedPUUID: z.string() }),
    query: z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
    response: z.array(ChampionMasteryV4ChampionMasteryDtoSchema),
  })

export const getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDHandler = defineHandler({
  param: z.object({ encryptedPUUID: z.string() }),
  response: z.int32(),
})

export const getLolPlatformV3ChampionRotationsHandler = defineHandler({
  response: ChampionV3ChampionInfoSchema,
})

export const getLolClashV1PlayersByPuuidPuuidHandler = defineHandler({
  param: z.object({ puuid: z.string() }),
  response: z.array(ClashV1PlayerDtoSchema),
})

export const getLolClashV1TeamsTeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: ClashV1TeamDtoSchema,
})

export const getLolClashV1TournamentsHandler = defineHandler({
  response: z.array(ClashV1TournamentDtoSchema),
})

export const getLolClashV1TournamentsByTeamTeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: ClashV1TournamentDtoSchema,
})

export const getLolClashV1TournamentsTournamentIdHandler = defineHandler({
  param: z.object({
    tournamentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ClashV1TournamentDtoSchema,
})

export const getLolLeagueExpV4EntriesQueueTierDivisionHandler = defineHandler({
  param: z.object({
    queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_TFT', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
    tier: z.enum([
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
    division: z.enum(['I', 'II', 'III', 'IV']),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(LeagueExpV4LeagueEntryDTOSchema),
})

export const getLolLeagueV4ChallengerleaguesByQueueQueueHandler = defineHandler({
  param: z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
  response: LeagueV4LeagueListDTOSchema,
})

export const getLolLeagueV4EntriesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: z.object({ encryptedPUUID: z.string() }),
  response: z.array(LeagueV4LeagueEntryDTOSchema),
})

export const getLolLeagueV4EntriesQueueTierDivisionHandler = defineHandler({
  param: z.object({
    division: z.enum(['I', 'II', 'III', 'IV']),
    tier: z.enum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
    queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(LeagueV4LeagueEntryDTOSchema),
})

export const getLolLeagueV4GrandmasterleaguesByQueueQueueHandler = defineHandler({
  param: z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
  response: LeagueV4LeagueListDTOSchema,
})

export const getLolLeagueV4MasterleaguesByQueueQueueHandler = defineHandler({
  param: z.object({ queue: z.enum(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
  response: LeagueV4LeagueListDTOSchema,
})

export const getLolChallengesV1ChallengesConfigHandler = defineHandler({
  response: z.array(LolChallengesV1ChallengeConfigInfoDtoSchema),
})

export const getLolChallengesV1ChallengesPercentilesHandler = defineHandler({
  response: z.record(z.string(), z.record(z.string(), z.number())),
})

export const getLolChallengesV1ChallengesChallengeIdConfigHandler = defineHandler({
  param: z.object({ challengeId: z.coerce.bigint().pipe(z.int64()) }),
  response: LolChallengesV1ChallengeConfigInfoDtoSchema,
})

export const getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelHandler = defineHandler(
  {
    param: z.object({
      level: z.enum([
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
      challengeId: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
    response: z.array(LolChallengesV1ApexPlayerInfoDtoSchema),
  },
)

export const getLolChallengesV1ChallengesChallengeIdPercentilesHandler = defineHandler({
  param: z.object({ challengeId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.record(z.string(), z.number()),
})

export const getLolChallengesV1PlayerDataPuuidHandler = defineHandler({
  param: z.object({ puuid: z.string() }),
  response: LolChallengesV1PlayerInfoDtoSchema,
})

export const getLolRsoMatchV1MatchesIdsHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    type: z.enum(['ranked', 'normal', 'tourney', 'tutorial']).exactOptional(),
    queue: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getLolRsoMatchV1MatchesMatchIdHandler = defineHandler({
  param: z.object({ matchId: z.string() }),
  response: MatchV5MatchDtoSchema,
})

export const getLolRsoMatchV1MatchesMatchIdTimelineHandler = defineHandler({
  param: z.object({ matchId: z.string() }),
  response: MatchV5TimelineDtoSchema,
})

export const getLolStatusV4PlatformDataHandler = defineHandler({
  response: LolStatusV4PlatformDataDtoSchema,
})

export const getLolMatchV5MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: z.object({ puuid: z.string() }),
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    queue: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    type: z.enum(['ranked', 'normal', 'tourney', 'tutorial']).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getLolMatchV5MatchesReplaysHandler = defineHandler({
  response: MatchV5ReplayDTOSchema,
})

export const getLolMatchV5MatchesMatchIdHandler = defineHandler({
  param: z.object({ matchId: z.string() }),
  response: MatchV5MatchDtoSchema,
})

export const getLolMatchV5MatchesMatchIdTimelineHandler = defineHandler({
  param: z.object({ matchId: z.string() }),
  response: MatchV5TimelineDtoSchema,
})

export const getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: z.object({ encryptedPUUID: z.string() }),
  response: SpectatorTftV5CurrentGameInfoSchema,
})

export const getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDHandler = defineHandler({
  param: z.object({ encryptedPUUID: z.string() }),
  response: SpectatorV5CurrentGameInfoSchema,
})

export const getLolSummonerV4SummonersByPuuidEncryptedPUUIDHandler = defineHandler({
  param: z.object({ encryptedPUUID: z.string() }),
  response: SummonerV4SummonerDTOSchema,
})

export const getLolSummonerV4SummonersMeHandler = defineHandler({
  response: SummonerV4SummonerDTOSchema,
})

export const postLolTournamentStubV5CodesHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    tournamentId: z.coerce.bigint().pipe(z.int64()),
  }),
  json: TournamentStubV5TournamentCodeParametersV5Schema,
  response: z.array(z.string()),
})

export const getLolTournamentStubV5CodesTournamentCodeHandler = defineHandler({
  param: z.object({ tournamentCode: z.string() }),
  response: TournamentStubV5TournamentCodeV5DTOSchema,
})

export const getLolTournamentStubV5LobbyEventsByCodeTournamentCodeHandler = defineHandler({
  param: z.object({ tournamentCode: z.string() }),
  response: TournamentStubV5LobbyEventV5DTOWrapperSchema,
})

export const postLolTournamentStubV5ProvidersHandler = defineHandler({
  json: TournamentStubV5ProviderRegistrationParametersV5Schema,
  response: z.int32(),
})

export const postLolTournamentStubV5TournamentsHandler = defineHandler({
  json: TournamentStubV5TournamentRegistrationParametersV5Schema,
  response: z.int32(),
})

export const postLolTournamentV5CodesHandler = defineHandler({
  query: z.object({
    tournamentId: z.coerce.bigint().pipe(z.int64()),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  json: TournamentV5TournamentCodeParametersV5Schema,
  response: z.array(z.string()),
})

export const getLolTournamentV5CodesTournamentCodeHandler = defineHandler({
  param: z.object({ tournamentCode: z.string() }),
  response: TournamentV5TournamentCodeV5DTOSchema,
})

export const putLolTournamentV5CodesTournamentCodeHandler = defineHandler({
  param: z.object({ tournamentCode: z.string() }),
  json: TournamentV5TournamentCodeUpdateParametersV5Schema,
})

export const getLolTournamentV5GamesByCodeTournamentCodeHandler = defineHandler({
  param: z.object({ tournamentCode: z.string() }),
  response: z.array(TournamentV5TournamentGamesV5Schema),
})

export const getLolTournamentV5LobbyEventsByCodeTournamentCodeHandler = defineHandler({
  param: z.object({ tournamentCode: z.string() }),
  response: TournamentV5LobbyEventV5DTOWrapperSchema,
})

export const postLolTournamentV5ProvidersHandler = defineHandler({
  json: TournamentV5ProviderRegistrationParametersV5Schema,
  response: z.int32(),
})

export const postLolTournamentV5TournamentsHandler = defineHandler({
  json: TournamentV5TournamentRegistrationParametersV5Schema,
  response: z.int32(),
})

export const getLorDeckV1DecksMeHandler = defineHandler({
  response: z.array(LorDeckV1DeckDtoSchema),
})

export const postLorDeckV1DecksMeHandler = defineHandler({
  json: LorDeckV1NewDeckDtoSchema,
  response: z.string(),
})

export const getLorInventoryV1CardsMeHandler = defineHandler({
  response: z.array(LorInventoryV1CardDtoSchema),
})

export const getLorMatchV1MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: z.object({ puuid: z.string() }),
  response: z.array(z.string()),
})

export const getLorMatchV1MatchesMatchIdHandler = defineHandler({
  param: z.object({ matchId: z.string() }),
  response: LorMatchV1MatchDtoSchema,
})

export const getLorRankedV1LeaderboardsHandler = defineHandler({
  response: LorRankedV1LeaderboardDtoSchema,
})

export const getLorStatusV1PlatformDataHandler = defineHandler({
  response: LorStatusV1PlatformDataDtoSchema,
})

export const getRiftboundContentV1ContentsHandler = defineHandler({
  query: z.object({ locale: z.string().exactOptional() }),
  response: RiftboundContentV1RiftboundContentDTOSchema,
})

export const getTftLeagueV1ByPuuidPuuidHandler = defineHandler({
  param: z.object({ puuid: z.string() }),
  response: z.array(TftLeagueV1LeagueEntryDTOSchema),
})

export const getTftLeagueV1ChallengerHandler = defineHandler({
  query: z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }),
  response: TftLeagueV1LeagueListDTOSchema,
})

export const getTftLeagueV1EntriesTierDivisionHandler = defineHandler({
  param: z.object({
    tier: z.enum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
    division: z.enum(['I', 'II', 'III', 'IV']),
  }),
  query: z.object({
    queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(TftLeagueV1LeagueEntryDTOSchema),
})

export const getTftLeagueV1GrandmasterHandler = defineHandler({
  query: z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }),
  response: TftLeagueV1LeagueListDTOSchema,
})

export const getTftLeagueV1MasterHandler = defineHandler({
  query: z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }),
  response: TftLeagueV1LeagueListDTOSchema,
})

export const getTftLeagueV1RatedLaddersQueueTopHandler = defineHandler({
  param: z.object({ queue: z.literal('RANKED_TFT_TURBO') }),
  response: z.array(TftLeagueV1TopRatedLadderEntryDtoSchema),
})

export const getTftMatchV1MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: z.object({ puuid: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getTftMatchV1MatchesMatchIdHandler = defineHandler({
  param: z.object({ matchId: z.string() }),
  response: TftMatchV1MatchDtoSchema,
})

export const getTftStatusV1PlatformDataHandler = defineHandler({
  response: TftStatusV1PlatformDataDtoSchema,
})

export const getTftSummonerV1SummonersByPuuidEncryptedPUUIDHandler = defineHandler({
  param: z.object({ encryptedPUUID: z.string() }),
  response: TftSummonerV1SummonerDTOSchema,
})

export const getTftSummonerV1SummonersMeHandler = defineHandler({
  response: TftSummonerV1SummonerDTOSchema,
})

export const getValMatchConsoleV1MatchesMatchIdHandler = defineHandler({
  param: z.object({ matchId: z.string() }),
  response: ValConsoleMatchV1MatchDtoSchema,
})

export const getValMatchConsoleV1MatchlistsByPuuidPuuidHandler = defineHandler({
  param: z.object({ puuid: z.string() }),
  query: z.object({ platformType: z.enum(['playstation', 'xbox']) }),
  response: ValConsoleMatchV1MatchlistDtoSchema,
})

export const getValMatchConsoleV1RecentMatchesByQueueQueueHandler = defineHandler({
  param: z.object({
    queue: z.enum([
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
  response: ValConsoleMatchV1RecentMatchesDtoSchema,
})

export const getValConsoleRankedV1LeaderboardsByActActIdHandler = defineHandler({
  param: z.object({ actId: z.string() }),
  query: z.object({
    platformType: z.enum(['playstation', 'xbox']),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ValConsoleRankedV1LeaderboardDtoSchema,
})

export const getValContentV1ContentsHandler = defineHandler({
  query: z.object({ locale: z.string().exactOptional() }),
  response: ValContentV1ContentDtoSchema,
})

export const getValMatchV1MatchesMatchIdHandler = defineHandler({
  param: z.object({ matchId: z.string() }),
  response: ValMatchV1MatchDtoSchema,
})

export const getValMatchV1MatchlistsByPuuidPuuidHandler = defineHandler({
  param: z.object({ puuid: z.string() }),
  response: ValMatchV1MatchlistDtoSchema,
})

export const getValMatchV1RecentMatchesByQueueQueueHandler = defineHandler({
  param: z.object({
    queue: z.enum([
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
  response: ValMatchV1RecentMatchesDtoSchema,
})

export const getValRankedV1LeaderboardsByActActIdHandler = defineHandler({
  param: z.object({ actId: z.string() }),
  query: z.object({
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ValRankedV1LeaderboardDtoSchema,
})

export const getValStatusV1PlatformDataHandler = defineHandler({
  response: ValStatusV1PlatformDataDtoSchema,
})

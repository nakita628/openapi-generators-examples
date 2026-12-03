import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorSchema = v.partial(
  v.object({
    status: v.partial(
      v.object({ status_code: v.pipe(v.number(), v.integer()), message: v.string() }),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const AccountV1AccountDtoSchema = v.object({
  puuid: v.pipe(v.string(), v.description('Encrypted PUUID. Exact length of 78 characters.')),
  gameName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "This field may be excluded from the response if the account doesn't have a gameName.",
      ),
    ),
  ),
  tagLine: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "This field may be excluded from the response if the account doesn't have a tagLine.",
      ),
    ),
  ),
})

export type AccountV1AccountDto = v.InferOutput<typeof AccountV1AccountDtoSchema>

export const AccountV1AccountRegionDTOSchema = v.pipe(
  v.object({
    puuid: v.pipe(
      v.string(),
      v.description(
        'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
      ),
    ),
    game: v.pipe(v.string(), v.description('Game to lookup active region')),
    region: v.pipe(v.string(), v.description('Player active region')),
  }),
  v.description('Account region'),
)

export type AccountV1AccountRegionDTO = v.InferOutput<typeof AccountV1AccountRegionDTOSchema>

export const AccountV1ActiveShardDtoSchema = v.object({
  puuid: v.string(),
  game: v.string(),
  activeShard: v.string(),
})

export type AccountV1ActiveShardDto = v.InferOutput<typeof AccountV1ActiveShardDtoSchema>

export const ChampionMasteryV4RewardConfigDtoSchema = v.pipe(
  v.object({
    rewardValue: v.pipe(v.string(), v.description('Reward value')),
    rewardType: v.pipe(v.string(), v.description('Reward type')),
    maximumReward: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximun reward'),
    ),
  }),
  v.description('This object contains required reward config information.'),
)

export type ChampionMasteryV4RewardConfigDto = v.InferOutput<
  typeof ChampionMasteryV4RewardConfigDtoSchema
>

export const ChampionMasteryV4NextSeasonMilestonesDtoSchema = v.pipe(
  v.object({
    requireGradeCounts: v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    rewardMarks: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Reward marks.'),
    ),
    bonus: v.pipe(v.boolean(), v.description('Bonus.')),
    rewardConfig: v.optional(
      v.pipe(ChampionMasteryV4RewardConfigDtoSchema, v.description('Reward configuration.')),
    ),
    totalGamesRequires: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  v.description('This object contains required next season milestone information.'),
)

export type ChampionMasteryV4NextSeasonMilestonesDto = v.InferOutput<
  typeof ChampionMasteryV4NextSeasonMilestonesDtoSchema
>

export const ChampionMasteryV4ChampionMasteryDtoSchema = v.pipe(
  v.object({
    puuid: v.pipe(
      v.string(),
      v.description(
        'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
      ),
    ),
    championPointsUntilNextLevel: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion.',
      ),
    ),
    chestGranted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Is chest granted for this champion or not in current season.'),
      ),
    ),
    championId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Champion ID for this entry.'),
    ),
    lastPlayTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Last time this champion was played by this player - in Unix milliseconds time format.',
      ),
    ),
    championLevel: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Champion level for specified player and champion combination.'),
    ),
    championPoints: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Total number of champion points for this player and champion combination - they are used to determine championLevel.',
      ),
    ),
    championPointsSinceLastLevel: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of points earned since current level has been achieved.'),
    ),
    markRequiredForNextLevel: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    championSeasonMilestone: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    nextSeasonMilestone: ChampionMasteryV4NextSeasonMilestonesDtoSchema,
    tokensEarned: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0.',
      ),
    ),
    milestoneGrades: v.optional(v.array(v.string())),
  }),
  v.description(
    'This object contains single Champion Mastery information for player and champion combination.',
  ),
)

export type ChampionMasteryV4ChampionMasteryDto = v.InferOutput<
  typeof ChampionMasteryV4ChampionMasteryDtoSchema
>

export const ChampionV3ChampionInfoSchema = v.object({
  newplayer: v.array(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  sr: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export type ChampionV3ChampionInfo = v.InferOutput<typeof ChampionV3ChampionInfoSchema>

export const ChampionV3ArraySchema = v.pipe(v.partial(v.object({})), v.description('UNKNOWN TYPE.'))

export type ChampionV3Array = v.InferOutput<typeof ChampionV3ArraySchema>

export const ClashV1PlayerDtoSchema = v.object({
  puuid: v.string(),
  teamId: v.optional(v.string()),
  position: v.pipe(
    v.picklist(['UNSELECTED', 'FILL', 'TOP', 'JUNGLE', 'MIDDLE', 'BOTTOM', 'UTILITY']),
    v.description('(Legal values:  UNSELECTED,  FILL,  TOP,  JUNGLE,  MIDDLE,  BOTTOM,  UTILITY)'),
  ),
  role: v.pipe(
    v.picklist(['CAPTAIN', 'MEMBER']),
    v.description('(Legal values:  CAPTAIN,  MEMBER)'),
  ),
})

export type ClashV1PlayerDto = v.InferOutput<typeof ClashV1PlayerDtoSchema>

export const ClashV1TeamDtoSchema = v.object({
  id: v.string(),
  tournamentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.string(),
  iconId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  tier: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  captain: v.pipe(v.string(), v.description('Summoner ID of the team captain.')),
  abbreviation: v.string(),
  players: v.pipe(v.array(ClashV1PlayerDtoSchema), v.description('Team members.')),
})

export type ClashV1TeamDto = v.InferOutput<typeof ClashV1TeamDtoSchema>

export const ClashV1TournamentPhaseDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  registrationTime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  startTime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  cancelled: v.boolean(),
})

export type ClashV1TournamentPhaseDto = v.InferOutput<typeof ClashV1TournamentPhaseDtoSchema>

export const ClashV1TournamentDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  themeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  nameKey: v.string(),
  nameKeySecondary: v.string(),
  schedule: v.pipe(v.array(ClashV1TournamentPhaseDtoSchema), v.description('Tournament phase.')),
})

export type ClashV1TournamentDto = v.InferOutput<typeof ClashV1TournamentDtoSchema>

export const LeagueExpV4MiniSeriesDTOSchema = v.object({
  losses: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  progress: v.string(),
  target: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  wins: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type LeagueExpV4MiniSeriesDTO = v.InferOutput<typeof LeagueExpV4MiniSeriesDTOSchema>

export const LeagueExpV4LeagueEntryDTOSchema = v.object({
  leagueId: v.optional(v.string()),
  summonerId: v.optional(v.pipe(v.string(), v.description("Player's summonerId (Encrypted)"))),
  puuid: v.pipe(v.string(), v.description("Player's encrypted puuid.")),
  queueType: v.string(),
  tier: v.string(),
  rank: v.pipe(v.string(), v.description("The player's division within a tier.")),
  leaguePoints: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  wins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Winning team on Summoners Rift. First placement in Teamfight Tactics.'),
  ),
  losses: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'Losing team on Summoners Rift. Second through eighth placement in Teamfight Tactics.',
    ),
  ),
  hotStreak: v.boolean(),
  veteran: v.boolean(),
  freshBlood: v.boolean(),
  inactive: v.boolean(),
  miniSeries: v.optional(LeagueExpV4MiniSeriesDTOSchema),
})

export type LeagueExpV4LeagueEntryDTO = v.InferOutput<typeof LeagueExpV4LeagueEntryDTOSchema>

export const LeagueV4MiniSeriesDTOSchema = v.object({
  losses: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  progress: v.string(),
  target: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  wins: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type LeagueV4MiniSeriesDTO = v.InferOutput<typeof LeagueV4MiniSeriesDTOSchema>

export const LeagueV4LeagueItemDTOSchema = v.object({
  freshBlood: v.boolean(),
  wins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Winning team on Summoners Rift.'),
  ),
  miniSeries: v.optional(LeagueV4MiniSeriesDTOSchema),
  inactive: v.boolean(),
  veteran: v.boolean(),
  hotStreak: v.boolean(),
  rank: v.string(),
  leaguePoints: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  losses: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Losing team on Summoners Rift.'),
  ),
  puuid: v.pipe(v.string(), v.description("Player's encrypted puuid.")),
  summonerId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      ),
    ),
  ),
})

export type LeagueV4LeagueItemDTO = v.InferOutput<typeof LeagueV4LeagueItemDTOSchema>

export const LeagueV4LeagueListDTOSchema = v.object({
  leagueId: v.optional(v.string()),
  entries: v.array(LeagueV4LeagueItemDTOSchema),
  tier: v.string(),
  name: v.optional(v.string()),
  queue: v.optional(v.string()),
})

export type LeagueV4LeagueListDTO = v.InferOutput<typeof LeagueV4LeagueListDTOSchema>

export const LeagueV4LeagueEntryDTOSchema = v.object({
  leagueId: v.optional(v.string()),
  puuid: v.pipe(v.string(), v.description("Player's encrypted puuid.")),
  queueType: v.string(),
  tier: v.optional(v.string()),
  rank: v.optional(v.pipe(v.string(), v.description("The player's division within a tier."))),
  leaguePoints: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  wins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Winning team on Summoners Rift.'),
  ),
  losses: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Losing team on Summoners Rift.'),
  ),
  hotStreak: v.boolean(),
  veteran: v.boolean(),
  freshBlood: v.boolean(),
  inactive: v.boolean(),
  miniSeries: v.optional(LeagueV4MiniSeriesDTOSchema),
  summonerId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      ),
    ),
  ),
})

export type LeagueV4LeagueEntryDTO = v.InferOutput<typeof LeagueV4LeagueEntryDTOSchema>

export const LolChallengesV1ChallengeConfigInfoDtoSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  localizedNames: v.record(v.string(), v.record(v.string(), v.string())),
  state: v.pipe(
    v.picklist(['DISABLED', 'HIDDEN', 'ENABLED', 'ARCHIVED']),
    v.description(
      'DISABLED - not visible and not calculated, HIDDEN - not visible, but calculated, ENABLED - visible and calculated, ARCHIVED - visible, but not calculated',
    ),
  ),
  tracking: v.optional(
    v.pipe(
      v.picklist(['LIFETIME', 'SEASON']),
      v.description(
        'LIFETIME - stats are incremented without reset, SEASON - stats are accumulated by season and reset at the beginning of new season',
      ),
    ),
  ),
  startTimestamp: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  endTimestamp: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  leaderboard: v.boolean(),
  thresholds: v.record(v.string(), v.number()),
})

export type LolChallengesV1ChallengeConfigInfoDto = v.InferOutput<
  typeof LolChallengesV1ChallengeConfigInfoDtoSchema
>

export const LolChallengesV1StateSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'DISABLED - not visible and not calculated,\nHIDDEN - not visible, but calculated,\nENABLED - visible and calculated,\nARCHIVED - visible, but not calculated',
  ),
)

export type LolChallengesV1State = v.InferOutput<typeof LolChallengesV1StateSchema>

export const LolChallengesV1TrackingSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'LIFETIME - stats are incremented without reset,\nSEASON - stats are accumulated by season and reset at the beginning of new season',
  ),
)

export type LolChallengesV1Tracking = v.InferOutput<typeof LolChallengesV1TrackingSchema>

export const LolChallengesV1ApexPlayerInfoDtoSchema = v.object({
  puuid: v.string(),
  value: v.number(),
  position: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type LolChallengesV1ApexPlayerInfoDto = v.InferOutput<
  typeof LolChallengesV1ApexPlayerInfoDtoSchema
>

export const LolChallengesV1LevelSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '0 NONE,\n1 IRON,\n2 BRONZE,\n3 SILVER,\n4 GOLD,\n5 PLATINUM,\n6 DIAMOND,\n7 MASTER,\n8 GRANDMASTER,\n9 CHALLENGER',
  ),
)

export type LolChallengesV1Level = v.InferOutput<typeof LolChallengesV1LevelSchema>

export const LolChallengesV1ChallengeInfoDtoSchema = v.object({
  percentile: v.number(),
  playersInLevel: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  achievedTime: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  value: v.number(),
  challengeId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  level: v.pipe(
    v.picklist([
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
    v.description(
      '(Legal values:  NONE,  IRON,  BRONZE,  SILVER,  GOLD,  PLATINUM,  DIAMOND,  MASTER,  GRANDMASTER,  CHALLENGER,  HIGHEST_NOT_LEADERBOARD_ONLY,  HIGHEST,  LOWEST)',
    ),
  ),
  position: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type LolChallengesV1ChallengeInfoDto = v.InferOutput<
  typeof LolChallengesV1ChallengeInfoDtoSchema
>

export const LolChallengesV1PlayerClientPreferencesDtoSchema = v.partial(
  v.object({
    bannerAccent: v.string(),
    title: v.string(),
    challengeIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    crestBorder: v.string(),
    prestigeCrestBorderLevel: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type LolChallengesV1PlayerClientPreferencesDto = v.InferOutput<
  typeof LolChallengesV1PlayerClientPreferencesDtoSchema
>

export const LolChallengesV1ChallengePointDtoSchema = v.object({
  level: v.string(),
  current: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  max: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  percentile: v.optional(v.number()),
  position: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type LolChallengesV1ChallengePointDto = v.InferOutput<
  typeof LolChallengesV1ChallengePointDtoSchema
>

export const LolChallengesV1PlayerInfoDtoSchema = v.object({
  challenges: v.array(LolChallengesV1ChallengeInfoDtoSchema),
  preferences: LolChallengesV1PlayerClientPreferencesDtoSchema,
  totalPoints: LolChallengesV1ChallengePointDtoSchema,
  categoryPoints: v.record(v.string(), LolChallengesV1ChallengePointDtoSchema),
})

export type LolChallengesV1PlayerInfoDto = v.InferOutput<typeof LolChallengesV1PlayerInfoDtoSchema>

export const LolRsoMatchV1MatchDtoSchema = v.pipe(
  v.partial(v.object({})),
  v.description('UNKNOWN TYPE.'),
)

export type LolRsoMatchV1MatchDto = v.InferOutput<typeof LolRsoMatchV1MatchDtoSchema>

export const LolRsoMatchV1TimelineDtoSchema = v.pipe(
  v.partial(v.object({})),
  v.description('UNKNOWN TYPE.'),
)

export type LolRsoMatchV1TimelineDto = v.InferOutput<typeof LolRsoMatchV1TimelineDtoSchema>

export const LolStatusV4ContentDtoSchema = v.object({ locale: v.string(), content: v.string() })

export type LolStatusV4ContentDto = v.InferOutput<typeof LolStatusV4ContentDtoSchema>

export const LolStatusV4UpdateDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  author: v.string(),
  publish: v.boolean(),
  publish_locations: v.pipe(
    v.array(v.picklist(['riotclient', 'riotstatus', 'game'])),
    v.description('(Legal values: riotclient, riotstatus, game)'),
  ),
  translations: v.array(LolStatusV4ContentDtoSchema),
  created_at: v.string(),
  updated_at: v.string(),
})

export type LolStatusV4UpdateDto = v.InferOutput<typeof LolStatusV4UpdateDtoSchema>

export const LolStatusV4StatusDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  maintenance_status: v.optional(
    v.pipe(
      v.picklist(['scheduled', 'in_progress', 'complete']),
      v.description('(Legal values:  scheduled,  in_progress,  complete)'),
    ),
  ),
  incident_severity: v.optional(
    v.pipe(
      v.picklist(['info', 'warning', 'critical']),
      v.description('(Legal values:  info,  warning,  critical)'),
    ),
  ),
  titles: v.array(LolStatusV4ContentDtoSchema),
  updates: v.array(LolStatusV4UpdateDtoSchema),
  created_at: v.string(),
  archive_at: v.optional(v.string()),
  updated_at: v.optional(v.string()),
  platforms: v.pipe(
    v.array(v.picklist(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch'])),
    v.description('(Legal values: windows, macos, android, ios, ps4, xbone, switch)'),
  ),
})

export type LolStatusV4StatusDto = v.InferOutput<typeof LolStatusV4StatusDtoSchema>

export const LolStatusV4PlatformDataDtoSchema = v.object({
  id: v.string(),
  name: v.string(),
  locales: v.array(v.string()),
  maintenances: v.array(LolStatusV4StatusDtoSchema),
  incidents: v.array(LolStatusV4StatusDtoSchema),
})

export type LolStatusV4PlatformDataDto = v.InferOutput<typeof LolStatusV4PlatformDataDtoSchema>

export const LorDeckV1DeckDtoSchema = v.object({
  id: v.string(),
  name: v.string(),
  code: v.string(),
})

export type LorDeckV1DeckDto = v.InferOutput<typeof LorDeckV1DeckDtoSchema>

export const LorDeckV1NewDeckDtoSchema = v.object({ name: v.string(), code: v.string() })

export type LorDeckV1NewDeckDto = v.InferOutput<typeof LorDeckV1NewDeckDtoSchema>

export const LorInventoryV1CardDtoSchema = v.object({ code: v.string(), count: v.string() })

export type LorInventoryV1CardDto = v.InferOutput<typeof LorInventoryV1CardDtoSchema>

export const LorMatchV1MetadataDtoSchema = v.object({
  data_version: v.pipe(v.string(), v.description('Match data version.')),
  match_id: v.pipe(v.string(), v.description('Match id.')),
  participants: v.pipe(v.array(v.string()), v.description('A list of participant PUUIDs.')),
})

export type LorMatchV1MetadataDto = v.InferOutput<typeof LorMatchV1MetadataDtoSchema>

export const LorMatchV1PlayerDtoSchema = v.object({
  puuid: v.string(),
  deck_id: v.string(),
  deck_code: v.pipe(
    v.string(),
    v.description(
      'Code for the deck played. Refer to LOR documentation for details on deck codes.',
    ),
  ),
  factions: v.array(v.string()),
  game_outcome: v.string(),
  order_of_play: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The order in which the players took turns.'),
  ),
})

export type LorMatchV1PlayerDto = v.InferOutput<typeof LorMatchV1PlayerDtoSchema>

export const LorMatchV1InfoDtoSchema = v.object({
  game_mode: v.pipe(
    v.picklist(['Constructed', 'Expeditions', 'Tutorial']),
    v.description('(Legal values:  Constructed,  Expeditions,  Tutorial)'),
  ),
  game_type: v.pipe(
    v.picklist([
      'Ranked',
      'Normal',
      'AI',
      'Tutorial',
      'VanillaTrial',
      'Singleton',
      'StandardGauntlet',
    ]),
    v.description(
      '(Legal values:  Ranked,  Normal,  AI,  Tutorial,  VanillaTrial,  Singleton,  StandardGauntlet)',
    ),
  ),
  game_start_time_utc: v.string(),
  game_version: v.string(),
  game_format: v.pipe(
    v.picklist(['standard', 'eternal']),
    v.description('(Legal values:  standard,  eternal)'),
  ),
  players: v.array(LorMatchV1PlayerDtoSchema),
  total_turn_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total turns taken by both players.'),
  ),
})

export type LorMatchV1InfoDto = v.InferOutput<typeof LorMatchV1InfoDtoSchema>

export const LorMatchV1MatchDtoSchema = v.object({
  metadata: v.pipe(LorMatchV1MetadataDtoSchema, v.description('Match metadata.')),
  info: v.pipe(LorMatchV1InfoDtoSchema, v.description('Match info.')),
})

export type LorMatchV1MatchDto = v.InferOutput<typeof LorMatchV1MatchDtoSchema>

export const LorRankedV1PlayerDtoSchema = v.object({
  name: v.string(),
  rank: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  lp: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('League points.'),
  ),
})

export type LorRankedV1PlayerDto = v.InferOutput<typeof LorRankedV1PlayerDtoSchema>

export const LorRankedV1LeaderboardDtoSchema = v.object({
  players: v.pipe(
    v.array(LorRankedV1PlayerDtoSchema),
    v.description('A list of players in Master tier.'),
  ),
})

export type LorRankedV1LeaderboardDto = v.InferOutput<typeof LorRankedV1LeaderboardDtoSchema>

export const LorStatusV1ContentDtoSchema = v.object({ locale: v.string(), content: v.string() })

export type LorStatusV1ContentDto = v.InferOutput<typeof LorStatusV1ContentDtoSchema>

export const LorStatusV1UpdateDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  author: v.string(),
  publish: v.boolean(),
  publish_locations: v.pipe(
    v.array(v.picklist(['riotclient', 'riotstatus', 'game'])),
    v.description('(Legal values: riotclient, riotstatus, game)'),
  ),
  translations: v.array(LorStatusV1ContentDtoSchema),
  created_at: v.string(),
  updated_at: v.string(),
})

export type LorStatusV1UpdateDto = v.InferOutput<typeof LorStatusV1UpdateDtoSchema>

export const LorStatusV1StatusDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  maintenance_status: v.pipe(
    v.picklist(['scheduled', 'in_progress', 'complete']),
    v.description('(Legal values:  scheduled,  in_progress,  complete)'),
  ),
  incident_severity: v.pipe(
    v.picklist(['info', 'warning', 'critical']),
    v.description('(Legal values:  info,  warning,  critical)'),
  ),
  titles: v.array(LorStatusV1ContentDtoSchema),
  updates: v.array(LorStatusV1UpdateDtoSchema),
  created_at: v.string(),
  archive_at: v.string(),
  updated_at: v.string(),
  platforms: v.pipe(
    v.array(v.picklist(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch'])),
    v.description('(Legal values: windows, macos, android, ios, ps4, xbone, switch)'),
  ),
})

export type LorStatusV1StatusDto = v.InferOutput<typeof LorStatusV1StatusDtoSchema>

export const LorStatusV1PlatformDataDtoSchema = v.object({
  id: v.string(),
  name: v.string(),
  locales: v.array(v.string()),
  maintenances: v.array(LorStatusV1StatusDtoSchema),
  incidents: v.array(LorStatusV1StatusDtoSchema),
})

export type LorStatusV1PlatformDataDto = v.InferOutput<typeof LorStatusV1PlatformDataDtoSchema>

export const MatchV5ReplayDTOSchema = v.object({
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total of replay files'),
  ),
  matchFileURLs: v.array(v.string()),
})

export type MatchV5ReplayDTO = v.InferOutput<typeof MatchV5ReplayDTOSchema>

export const MatchV5MetadataDtoSchema = v.object({
  dataVersion: v.pipe(v.string(), v.description('Match data version.')),
  matchId: v.pipe(v.string(), v.description('Match id.')),
  participants: v.pipe(v.array(v.string()), v.description('A list of participant PUUIDs.')),
})

export type MatchV5MetadataDto = v.InferOutput<typeof MatchV5MetadataDtoSchema>

export const MatchV5ChallengesDtoSchema = v.pipe(
  v.partial(
    v.object({
      '12AssistStreakCount': v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      baronBuffGoldAdvantageOverThreshold: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      controlWardTimeCoverageInRiverOrEnemyHalf: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      earliestBaron: v.number(),
      earliestDragonTakedown: v.number(),
      earliestElderDragon: v.number(),
      earlyLaningPhaseGoldExpAdvantage: v.number(),
      fasterSupportQuestCompletion: v.union([v.literal(0), v.literal(1)]),
      fastestLegendary: v.number(),
      hadAfkTeammate: v.union([v.literal(0), v.literal(1)]),
      highestChampionDamage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      highestCrowdControlScore: v.union([v.literal(0), v.literal(1)]),
      highestWardKills: v.union([v.literal(0), v.literal(1)]),
      junglerKillsEarlyJungle: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      killsOnLanersEarlyJungleAsJungler: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      laningPhaseGoldExpAdvantage: v.union([v.literal(0), v.literal(1)]),
      legendaryCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxCsAdvantageOnLaneOpponent: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      maxLevelLeadLaneOpponent: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      mostWardsDestroyedOneSweeper: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      mythicItemUsed: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      playedChampSelectPosition: v.union([v.literal(0), v.literal(1)]),
      soloTurretsLategame: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      takedownsFirst25Minutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      teleportTakedowns: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      thirdInhibitorDestroyedTime: v.number(),
      threeWardsOneSweeperCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      visionScoreAdvantageLaneOpponent: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      InfernalScalePickup: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fistBumpParticipation: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      voidMonsterKill: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      abilityUses: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      acesBefore15Minutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      alliedJungleMonsterKills: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      baronTakedowns: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      blastConeOppositeOpponentCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bountyGold: v.number(),
      buffsStolen: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      completeSupportQuestInTime: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      controlWardsPlaced: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      damagePerMinute: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      damageTakenOnTeamPercentage: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      dancedWithRiftHerald: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      deathsByEnemyChamps: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dodgeSkillShotsSmallWindow: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      doubleAces: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      dragonTakedowns: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      legendaryItemUsed: v.array(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      effectiveHealAndShielding: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      elderDragonKillsWithOpposingSoul: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      elderDragonMultikills: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enemyChampionImmobilizations: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enemyJungleMonsterKills: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      epicMonsterKillsNearEnemyJungler: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      epicMonsterKillsWithin30SecondsOfSpawn: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      epicMonsterSteals: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      epicMonsterStolenWithoutSmite: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      firstTurretKilled: v.number(),
      firstTurretKilledTime: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      flawlessAces: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fullTeamTakedown: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      gameLength: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      getTakedownsInAllLanesEarlyJungleAsLaner: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      goldPerMinute: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      hadOpenNexus: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      immobilizeAndKillWithAlly: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      initialBuffCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      initialCrabCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      jungleCsBefore10Minutes: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      junglerTakedownsNearDamagedEpicMonster: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      kda: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      killAfterHiddenWithAlly: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      killedChampTookFullTeamDamageSurvived: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      killingSprees: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      killParticipation: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      killsNearEnemyTurret: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      killsOnOtherLanesEarlyJungleAsLaner: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      killsOnRecentlyHealedByAramPack: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      killsUnderOwnTurret: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      killsWithHelpFromEpicMonster: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      knockEnemyIntoTeamAndKill: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      kTurretsDestroyedBeforePlatesFall: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      landSkillShotsEarlyGame: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      laneMinionsFirst10Minutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      lostAnInhibitor: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      maxKillDeficit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      mejaisFullStackInTime: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      moreEnemyJungleThanOpponent: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      multiKillOneSpell: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
        ),
      ),
      multikills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      multikillsAfterAggressiveFlash: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      multiTurretRiftHeraldCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      outerTurretExecutesBefore10Minutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      outnumberedKills: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      outnumberedNexusKill: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      perfectDragonSoulsTaken: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      perfectGame: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pickKillWithAlly: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      poroExplosions: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quickCleanse: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quickFirstTurret: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quickSoloKills: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      riftHeraldTakedowns: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      saveAllyFromDeath: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      scuttleCrabKills: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      shortestTimeToAceFromFirstTakedown: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      skillshotsDodged: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      skillshotsHit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      snowballsHit: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      soloBaronKills: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SWARM_DefeatAatrox: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SWARM_DefeatBriar: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SWARM_DefeatMiniBosses: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SWARM_EvolveWeapon: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SWARM_Have3Passives: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SWARM_KillEnemy: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SWARM_PickupGold: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      SWARM_ReachLevel50: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SWARM_Survive15Min: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      SWARM_WinWith5EvolvedWeapons: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      soloKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      stealthWardsPlaced: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      survivedSingleDigitHpCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      survivedThreeImmobilizesInFight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      takedownOnFirstTurret: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      takedowns: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      takedownsAfterGainingLevelAdvantage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      takedownsBeforeJungleMinionSpawn: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      takedownsFirstXMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      takedownsInAlcove: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      takedownsInEnemyFountain: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      teamBaronKills: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      teamDamagePercentage: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      teamElderDragonKills: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      teamRiftHeraldKills: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tookLargeDamageSurvived: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      turretPlatesTaken: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      turretsTakenWithRiftHerald: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Any player who damages a tower that is destroyed within 30 seconds of a Rift Herald charge will receive credit. A player who does not damage the tower will not receive credit.',
        ),
      ),
      turretTakedowns: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      twentyMinionsIn3SecondsCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      twoWardsOneSweeperCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      unseenRecalls: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      visionScorePerMinute: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      wardsGuarded: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      wardTakedowns: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      wardTakedownsBefore20M: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      HealFromMapSources: v.number(),
    }),
  ),
  v.description('Challenges DTO'),
)

export type MatchV5ChallengesDto = v.InferOutput<typeof MatchV5ChallengesDtoSchema>

export const MatchV5MissionsDtoSchema = v.pipe(
  v.partial(
    v.object({
      playerScore0: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore1: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore2: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore3: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore4: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore5: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore6: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore7: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore8: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore9: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore10: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      playerScore11: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.description('Missions DTO'),
)

export type MatchV5MissionsDto = v.InferOutput<typeof MatchV5MissionsDtoSchema>

export const MatchV5PerkStatsDtoSchema = v.object({
  defense: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  flex: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  offense: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5PerkStatsDto = v.InferOutput<typeof MatchV5PerkStatsDtoSchema>

export const MatchV5PerkStyleSelectionDtoSchema = v.object({
  perk: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  var1: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  var2: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  var3: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5PerkStyleSelectionDto = v.InferOutput<typeof MatchV5PerkStyleSelectionDtoSchema>

export const MatchV5PerkStyleDtoSchema = v.object({
  description: v.string(),
  selections: v.array(MatchV5PerkStyleSelectionDtoSchema),
  style: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5PerkStyleDto = v.InferOutput<typeof MatchV5PerkStyleDtoSchema>

export const MatchV5PerksDtoSchema = v.object({
  statPerks: MatchV5PerkStatsDtoSchema,
  styles: v.array(MatchV5PerkStyleDtoSchema),
})

export type MatchV5PerksDto = v.InferOutput<typeof MatchV5PerksDtoSchema>

export const MatchV5ParticipantPlayerBehaviorDtoSchema = v.partial(
  v.object({
    PlayerBehavior_IsHeroInCombat: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type MatchV5ParticipantPlayerBehaviorDto = v.InferOutput<
  typeof MatchV5ParticipantPlayerBehaviorDtoSchema
>

export const MatchV5ParticipantDtoSchema = v.object({
  allInPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Yellow crossed swords'),
    ),
  ),
  assistMePings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Green flag'),
    ),
  ),
  assists: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  baronKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  bountyLevel: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  champExperience: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  champLevel: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  championId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'Prior to patch 11.4, on Feb 18th, 2021, this field returned invalid championIds. We recommend determining the champion based on the championName field for matches played prior to patch 11.4.',
    ),
  ),
  championName: v.string(),
  commandPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Blue generic ping (ALT+click)'),
    ),
  ),
  championTransform: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      "This field is currently only utilized for Kayn's transformations. (Legal values: 0 - None, 1 - Slayer, 2 - Assassin)",
    ),
  ),
  consumablesPurchased: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  challenges: v.optional(MatchV5ChallengesDtoSchema),
  damageDealtToBuildings: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  damageDealtToObjectives: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  damageDealtToTurrets: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  damageSelfMitigated: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  deaths: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  detectorWardsPlaced: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  doubleKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  dragonKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  eligibleForProgression: v.optional(v.boolean()),
  enemyMissingPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Yellow questionmark'),
    ),
  ),
  enemyVisionPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Red eyeball'),
    ),
  ),
  firstBloodAssist: v.boolean(),
  firstBloodKill: v.boolean(),
  firstTowerAssist: v.boolean(),
  firstTowerKill: v.boolean(),
  gameEndedInEarlySurrender: v.pipe(
    v.boolean(),
    v.description(
      "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
    ),
  ),
  gameEndedInSurrender: v.boolean(),
  holdPings: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  getBackPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Yellow circle with horizontal line'),
    ),
  ),
  goldEarned: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  goldSpent: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  individualPosition: v.pipe(
    v.string(),
    v.description(
      'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
    ),
  ),
  inhibitorKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  inhibitorTakedowns: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  inhibitorsLost: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  item0: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  item1: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  item2: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  item3: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  item4: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  item5: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  item6: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  itemsPurchased: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  killingSprees: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  kills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  lane: v.string(),
  largestCriticalStrike: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  largestKillingSpree: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  largestMultiKill: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  longestTimeSpentLiving: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  magicDamageDealt: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  magicDamageDealtToChampions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  magicDamageTaken: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  missions: v.optional(MatchV5MissionsDtoSchema),
  neutralMinionsKilled: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'neutralMinionsKilled = mNeutralMinionsKilled, which is incremented on kills of kPet and kJungleMonster',
    ),
  ),
  needVisionPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Green ward'),
    ),
  ),
  nexusKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  nexusTakedowns: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  nexusLost: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  objectivesStolen: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  objectivesStolenAssists: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  onMyWayPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Blue arrow pointing at ground'),
    ),
  ),
  participantId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  playerScore0: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore1: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore2: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore3: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore4: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore5: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore6: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore7: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore8: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore9: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore10: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  playerScore11: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  pentaKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  perks: MatchV5PerksDtoSchema,
  physicalDamageDealt: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  physicalDamageDealtToChampions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  physicalDamageTaken: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  placement: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  playerAugment1: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  playerAugment2: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  playerAugment3: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  playerAugment4: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  playerSubteamId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  pushPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Green minion'),
    ),
  ),
  profileIcon: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  puuid: v.string(),
  quadraKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  riotIdGameName: v.optional(v.string()),
  riotIdTagline: v.optional(v.string()),
  role: v.string(),
  sightWardsBoughtInGame: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  spell1Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  spell2Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  spell3Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  spell4Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  subteamPlacement: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  summoner1Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  summoner1Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  summoner2Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  summoner2Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  summonerId: v.string(),
  summonerLevel: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  summonerName: v.string(),
  teamEarlySurrendered: v.boolean(),
  teamId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  teamPosition: v.pipe(
    v.string(),
    v.description(
      'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
    ),
  ),
  timeCCingOthers: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  timePlayed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  totalAllyJungleMinionsKilled: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalDamageDealt: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  totalDamageDealtToChampions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  totalDamageShieldedOnTeammates: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  totalDamageTaken: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  totalEnemyJungleMinionsKilled: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalHeal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHeal is incremented by the amount of health received. This includes healing enemies, jungle monsters, yourself, etc',
    ),
  ),
  totalHealsOnTeammates: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHealsOnTeammates is incremented by the amount of health received.  This is post modified, so if you heal someone missing 5 health for 100 you will get +5 totalHealsOnTeammates',
    ),
  ),
  totalMinionsKilled: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'totalMillionsKilled = mMinionsKilled, which is only incremented on kills of kTeamMinion, kMeleeLaneMinion, kSuperLaneMinion, kRangedLaneMinion and kSiegeLaneMinion',
    ),
  ),
  totalTimeCCDealt: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  totalTimeSpentDead: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  totalUnitsHealed: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  tripleKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  trueDamageDealt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  trueDamageDealtToChampions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  trueDamageTaken: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  turretKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  turretTakedowns: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  turretsLost: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  unrealKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  visionScore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  visionClearedPings: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  visionWardsBoughtInGame: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  wardsKilled: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  wardsPlaced: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  win: v.boolean(),
  baitPings: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  dangerPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('https://github.com/RiotGames/developer-relations/issues/870'),
    ),
  ),
  basicPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('https://github.com/RiotGames/developer-relations/issues/814'),
    ),
  ),
  playerAugment5: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  playerAugment6: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  riotIdName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated, use `riotIdGameName`. This field name was briefly used instead of `riotIdGameName`, prior to patch 14.5.',
      ),
    ),
  ),
  retreatPings: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('https://github.com/RiotGames/developer-relations/issues/814'),
    ),
  ),
  championSkinId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  damageDealtToEpicMonsters: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  roleBoundItem: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  PlayerBehavior: v.optional(
    v.pipe(
      MatchV5ParticipantPlayerBehaviorDtoSchema,
      v.description(
        'https://github.com/RiotGames/developer-relations/issues/754#issuecomment-3940157820',
      ),
    ),
  ),
  causedGameEndFromIGNBSurrender: v.optional(v.boolean()),
  gameEndedInIGNBSurrender: v.optional(v.boolean()),
  positionAssignedByMatchmaking: v.optional(v.string()),
  selectedRolePreferences: v.optional(v.string()),
  teamIGNBSurrendered: v.optional(v.boolean()),
  wasPremadeWithIGNBGameEndCauser: v.optional(v.boolean()),
  wasPremadeWithSevereTransgressor: v.optional(v.boolean()),
  wasSevereTransgressor: v.optional(v.boolean()),
})

export type MatchV5ParticipantDto = v.InferOutput<typeof MatchV5ParticipantDtoSchema>

export const MatchV5BanDtoSchema = v.object({
  championId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  pickTurn: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5BanDto = v.InferOutput<typeof MatchV5BanDtoSchema>

export const MatchV5ObjectiveDtoSchema = v.object({
  first: v.boolean(),
  kills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5ObjectiveDto = v.InferOutput<typeof MatchV5ObjectiveDtoSchema>

export const MatchV5ObjectivesDtoSchema = v.object({
  baron: MatchV5ObjectiveDtoSchema,
  champion: MatchV5ObjectiveDtoSchema,
  dragon: MatchV5ObjectiveDtoSchema,
  horde: v.optional(MatchV5ObjectiveDtoSchema),
  inhibitor: MatchV5ObjectiveDtoSchema,
  riftHerald: MatchV5ObjectiveDtoSchema,
  tower: MatchV5ObjectiveDtoSchema,
  atakhan: v.optional(MatchV5ObjectiveDtoSchema),
})

export type MatchV5ObjectivesDto = v.InferOutput<typeof MatchV5ObjectivesDtoSchema>

export const MatchV5FeatDtoSchema = v.partial(
  v.object({
    featState: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MatchV5FeatDto = v.InferOutput<typeof MatchV5FeatDtoSchema>

export const MatchV5FeatsDtoSchema = v.partial(
  v.object({
    EPIC_MONSTER_KILL: MatchV5FeatDtoSchema,
    FIRST_BLOOD: MatchV5FeatDtoSchema,
    FIRST_TURRET: MatchV5FeatDtoSchema,
  }),
)

export type MatchV5FeatsDto = v.InferOutput<typeof MatchV5FeatsDtoSchema>

export const MatchV5TeamDtoSchema = v.object({
  bans: v.array(MatchV5BanDtoSchema),
  objectives: MatchV5ObjectivesDtoSchema,
  teamId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  win: v.boolean(),
  feats: v.optional(MatchV5FeatsDtoSchema),
})

export type MatchV5TeamDto = v.InferOutput<typeof MatchV5TeamDtoSchema>

export const MatchV5InfoDtoSchema = v.object({
  endOfGameResult: v.optional(
    v.pipe(v.string(), v.description('Refer to indicate if the game ended in termination.')),
  ),
  gameCreation: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Unix timestamp for when the game is created on the game server (i.e., the loading screen).',
    ),
  ),
  gameDuration: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      "Prior to patch 11.20, this field returns the game length in milliseconds calculated from gameEndTimestamp - gameStartTimestamp. Post patch 11.20, this field returns the max timePlayed of any participant in the game in seconds, which makes the behavior of this field consistent with that of match-v4. The best way to handling the change in this field is to treat the value as milliseconds if the gameEndTimestamp field isn't in the response and to treat the value as seconds if gameEndTimestamp is in the response.",
    ),
  ),
  gameEndTimestamp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Unix timestamp for when match ends on the game server. This timestamp can occasionally be significantly longer than when the match "ends". The most reliable way of determining the timestamp for the end of the match would be to add the max time played of any participant to the gameStartTimestamp. This field was added to match-v5 in patch 11.20 on Oct 5th, 2021.',
      ),
    ),
  ),
  gameId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  gameMode: v.pipe(v.string(), v.description('Refer to the Game Constants documentation.')),
  gameName: v.string(),
  gameStartTimestamp: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Unix timestamp for when match starts on the game server.'),
  ),
  gameType: v.string(),
  gameVersion: v.pipe(
    v.string(),
    v.description('The first two parts can be used to determine the patch a game was played on.'),
  ),
  mapId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Refer to the Game Constants documentation.'),
  ),
  participants: v.array(MatchV5ParticipantDtoSchema),
  platformId: v.pipe(v.string(), v.description('Platform where the match was played.')),
  queueId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Refer to the Game Constants documentation.'),
  ),
  teams: v.array(MatchV5TeamDtoSchema),
  tournamentCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Tournament code used to generate the match. This field was added to match-v5 in patch 11.13 on June 23rd, 2021.',
      ),
    ),
  ),
  gameModeMutators: v.optional(v.array(v.string())),
})

export type MatchV5InfoDto = v.InferOutput<typeof MatchV5InfoDtoSchema>

export const MatchV5MatchDtoSchema = v.object({
  metadata: v.pipe(MatchV5MetadataDtoSchema, v.description('Match metadata.')),
  info: v.pipe(MatchV5InfoDtoSchema, v.description('Match info.')),
})

export type MatchV5MatchDto = v.InferOutput<typeof MatchV5MatchDtoSchema>

export const MatchV5MetadataTimeLineDtoSchema = v.object({
  dataVersion: v.pipe(v.string(), v.description('Match data version.')),
  matchId: v.pipe(v.string(), v.description('Match id.')),
  participants: v.pipe(v.array(v.string()), v.description('A list of participant PUUIDs.')),
})

export type MatchV5MetadataTimeLineDto = v.InferOutput<typeof MatchV5MetadataTimeLineDtoSchema>

export const MatchV5ParticipantTimeLineDtoSchema = v.object({
  participantId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  puuid: v.string(),
})

export type MatchV5ParticipantTimeLineDto = v.InferOutput<
  typeof MatchV5ParticipantTimeLineDtoSchema
>

export const MatchV5PositionDtoSchema = v.object({
  x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5PositionDto = v.InferOutput<typeof MatchV5PositionDtoSchema>

export const MatchV5MatchTimelineVictimDamageSchema = v.object({
  basic: v.boolean(),
  magicDamage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.string(),
  participantId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  physicalDamage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  spellName: v.string(),
  spellSlot: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  trueDamage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  type: v.string(),
})

export type MatchV5MatchTimelineVictimDamage = v.InferOutput<
  typeof MatchV5MatchTimelineVictimDamageSchema
>

export const MatchV5EventsTimeLineDtoSchema = v.object({
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  realTimestamp: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: v.string(),
  itemId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  participantId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  levelUpType: v.optional(v.string()),
  skillSlot: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  creatorId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  wardType: v.optional(v.string()),
  level: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  assistingParticipantIds: v.optional(
    v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  bounty: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  killStreakLength: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  killerId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  position: v.optional(MatchV5PositionDtoSchema),
  victimDamageDealt: v.optional(v.array(MatchV5MatchTimelineVictimDamageSchema)),
  victimDamageReceived: v.optional(v.array(MatchV5MatchTimelineVictimDamageSchema)),
  victimId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  killType: v.optional(v.string()),
  laneType: v.optional(v.string()),
  teamId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  multiKillLength: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  killerTeamId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  monsterType: v.optional(v.string()),
  monsterSubType: v.optional(v.string()),
  buildingType: v.optional(v.string()),
  towerType: v.optional(v.string()),
  afterId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  beforeId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  goldGain: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  gameId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  winningTeam: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  transformType: v.optional(v.string()),
  name: v.optional(v.string()),
  shutdownBounty: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  actualStartTime: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  featType: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  featValue: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  victimTeamfightDamageDealt: v.optional(v.array(MatchV5MatchTimelineVictimDamageSchema)),
  victimTeamfightDamageReceived: v.optional(v.array(MatchV5MatchTimelineVictimDamageSchema)),
})

export type MatchV5EventsTimeLineDto = v.InferOutput<typeof MatchV5EventsTimeLineDtoSchema>

export const MatchV5ChampionStatsDtoSchema = v.object({
  abilityHaste: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  abilityPower: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  armor: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  armorPen: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  armorPenPercent: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  attackDamage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  attackSpeed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  bonusArmorPenPercent: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  bonusMagicPenPercent: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  ccReduction: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  cooldownReduction: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  health: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  healthMax: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  healthRegen: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  lifesteal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  magicPen: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  magicPenPercent: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  magicResist: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  movementSpeed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  omnivamp: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  physicalVamp: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  power: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  powerMax: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  powerRegen: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  spellVamp: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5ChampionStatsDto = v.InferOutput<typeof MatchV5ChampionStatsDtoSchema>

export const MatchV5DamageStatsDtoSchema = v.object({
  magicDamageDone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  magicDamageDoneToChampions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  magicDamageTaken: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  physicalDamageDone: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  physicalDamageDoneToChampions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  physicalDamageTaken: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  totalDamageDone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  totalDamageDoneToChampions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  totalDamageTaken: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  trueDamageDone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  trueDamageDoneToChampions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  trueDamageTaken: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5DamageStatsDto = v.InferOutput<typeof MatchV5DamageStatsDtoSchema>

export const MatchV5ParticipantFrameDtoSchema = v.object({
  championStats: MatchV5ChampionStatsDtoSchema,
  currentGold: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  damageStats: MatchV5DamageStatsDtoSchema,
  goldPerSecond: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  jungleMinionsKilled: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  minionsKilled: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  participantId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  position: MatchV5PositionDtoSchema,
  timeEnemySpentControlled: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  totalGold: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  xp: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5ParticipantFrameDto = v.InferOutput<typeof MatchV5ParticipantFrameDtoSchema>

export const MatchV5FramesTimeLineDtoSchema = v.object({
  events: v.array(MatchV5EventsTimeLineDtoSchema),
  participantFrames: v.optional(v.record(v.string(), MatchV5ParticipantFrameDtoSchema)),
  timestamp: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MatchV5FramesTimeLineDto = v.InferOutput<typeof MatchV5FramesTimeLineDtoSchema>

export const MatchV5InfoTimeLineDtoSchema = v.object({
  endOfGameResult: v.optional(
    v.pipe(v.string(), v.description('Refer to indicate if the game ended in termination.')),
  ),
  frameInterval: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  gameId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  participants: v.optional(v.array(MatchV5ParticipantTimeLineDtoSchema)),
  frames: v.array(MatchV5FramesTimeLineDtoSchema),
})

export type MatchV5InfoTimeLineDto = v.InferOutput<typeof MatchV5InfoTimeLineDtoSchema>

export const MatchV5TimelineDtoSchema = v.object({
  metadata: v.pipe(MatchV5MetadataTimeLineDtoSchema, v.description('Match metadata.')),
  info: v.pipe(MatchV5InfoTimeLineDtoSchema, v.description('Match info.')),
})

export type MatchV5TimelineDto = v.InferOutput<typeof MatchV5TimelineDtoSchema>

export const MatchV5ParticipantFramesDtoSchema = v.object({
  '1-9': v.pipe(
    MatchV5ParticipantFrameDtoSchema,
    v.description('Key value mapping for each participant'),
  ),
})

export type MatchV5ParticipantFramesDto = v.InferOutput<typeof MatchV5ParticipantFramesDtoSchema>

export const RiftboundContentV1CardStatsDTOSchema = v.object({
  energy: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  might: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  cost: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  power: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type RiftboundContentV1CardStatsDTO = v.InferOutput<
  typeof RiftboundContentV1CardStatsDTOSchema
>

export const RiftboundContentV1CardArtDTOSchema = v.object({
  thumbnailURL: v.string(),
  fullURL: v.string(),
  artist: v.string(),
})

export type RiftboundContentV1CardArtDTO = v.InferOutput<typeof RiftboundContentV1CardArtDTOSchema>

export const RiftboundContentV1CardDTOSchema = v.object({
  id: v.pipe(v.string(), v.description('Card ID')),
  collectorNumber: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  set: v.string(),
  name: v.pipe(v.string(), v.description('Card Name')),
  description: v.string(),
  type: v.pipe(v.string(), v.description('Card Type')),
  rarity: v.string(),
  faction: v.string(),
  stats: RiftboundContentV1CardStatsDTOSchema,
  art: RiftboundContentV1CardArtDTOSchema,
  flavorText: v.string(),
  tags: v.array(v.string()),
  subtitle: v.string(),
  effect: v.pipe(v.string(), v.description('Optional field')),
})

export type RiftboundContentV1CardDTO = v.InferOutput<typeof RiftboundContentV1CardDTOSchema>

export const RiftboundContentV1SetDTOSchema = v.object({
  id: v.pipe(v.string(), v.description('Set ID')),
  name: v.pipe(v.string(), v.description('Set Name')),
  cards: v.array(RiftboundContentV1CardDTOSchema),
})

export type RiftboundContentV1SetDTO = v.InferOutput<typeof RiftboundContentV1SetDTOSchema>

export const RiftboundContentV1RiftboundContentDTOSchema = v.object({
  game: v.pipe(v.string(), v.description('Game Name')),
  version: v.pipe(v.string(), v.description('Content version')),
  lastUpdated: v.pipe(v.string(), v.description('ISO Timestamp of content last update')),
  sets: v.array(RiftboundContentV1SetDTOSchema),
})

export type RiftboundContentV1RiftboundContentDTO = v.InferOutput<
  typeof RiftboundContentV1RiftboundContentDTOSchema
>

export const SpectatorTftV5BannedChampionSchema = v.object({
  pickTurn: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The turn during which the champion was banned'),
  ),
  championId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the banned champion'),
  ),
  teamId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the team that banned the champion'),
  ),
})

export type SpectatorTftV5BannedChampion = v.InferOutput<typeof SpectatorTftV5BannedChampionSchema>

export const SpectatorTftV5ObserverSchema = v.object({
  encryptionKey: v.pipe(
    v.string(),
    v.description('Key used to decrypt the spectator grid game data for playback'),
  ),
})

export type SpectatorTftV5Observer = v.InferOutput<typeof SpectatorTftV5ObserverSchema>

export const SpectatorTftV5PerksSchema = v.object({
  perkIds: v.pipe(
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    v.description('IDs of the perks/runes assigned.'),
  ),
  perkStyle: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Primary runes path'),
  ),
  perkSubStyle: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Secondary runes path'),
  ),
})

export type SpectatorTftV5Perks = v.InferOutput<typeof SpectatorTftV5PerksSchema>

export const SpectatorTftV5GameCustomizationObjectSchema = v.object({
  category: v.pipe(v.string(), v.description('Category identifier for Game Customization')),
  content: v.pipe(v.string(), v.description('Game Customization content')),
})

export type SpectatorTftV5GameCustomizationObject = v.InferOutput<
  typeof SpectatorTftV5GameCustomizationObjectSchema
>

export const SpectatorTftV5CurrentGameParticipantSchema = v.object({
  championId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the champion played by this participant'),
  ),
  perks: v.optional(
    v.pipe(SpectatorTftV5PerksSchema, v.description('Perks/Runes Reforged Information')),
  ),
  profileIconId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the profile icon used by this participant'),
  ),
  teamId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description("The team ID of this participant, indicating the participant's team"),
  ),
  puuid: v.optional(
    v.pipe(
      v.string(),
      v.description('The encrypted puuid of this participant. null when the player is anonym.'),
    ),
  ),
  spell1Id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the first summoner spell used by this participant'),
  ),
  spell2Id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the second summoner spell used by this participant'),
  ),
  gameCustomizationObjects: v.pipe(
    v.array(SpectatorTftV5GameCustomizationObjectSchema),
    v.description('List of Game Customizations'),
  ),
  riotId: v.optional(v.string()),
})

export type SpectatorTftV5CurrentGameParticipant = v.InferOutput<
  typeof SpectatorTftV5CurrentGameParticipantSchema
>

export const SpectatorTftV5CurrentGameInfoSchema = v.object({
  gameId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the game'),
  ),
  gameType: v.pipe(v.string(), v.description('The game type')),
  gameStartTime: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The game start time represented in epoch milliseconds'),
  ),
  mapId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the map'),
  ),
  gameLength: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The amount of time in seconds that has passed since the game started'),
  ),
  platformId: v.pipe(
    v.string(),
    v.description('The ID of the platform on which the game is being played'),
  ),
  gameMode: v.pipe(v.string(), v.description('The game mode')),
  bannedChampions: v.pipe(
    v.array(SpectatorTftV5BannedChampionSchema),
    v.description('Banned champion information'),
  ),
  gameQueueConfigId: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The queue type (queue types are documented on the Game Constants page)'),
    ),
  ),
  observers: v.pipe(SpectatorTftV5ObserverSchema, v.description('The observer information')),
  participants: v.pipe(
    v.array(SpectatorTftV5CurrentGameParticipantSchema),
    v.description('The participant information'),
  ),
})

export type SpectatorTftV5CurrentGameInfo = v.InferOutput<
  typeof SpectatorTftV5CurrentGameInfoSchema
>

export const SpectatorV5BannedChampionSchema = v.object({
  pickTurn: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The turn during which the champion was banned'),
  ),
  championId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the banned champion'),
  ),
  teamId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the team that banned the champion'),
  ),
})

export type SpectatorV5BannedChampion = v.InferOutput<typeof SpectatorV5BannedChampionSchema>

export const SpectatorV5ObserverSchema = v.object({
  encryptionKey: v.pipe(
    v.string(),
    v.description('Key used to decrypt the spectator grid game data for playback'),
  ),
})

export type SpectatorV5Observer = v.InferOutput<typeof SpectatorV5ObserverSchema>

export const SpectatorV5PerksSchema = v.object({
  perkIds: v.pipe(
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    v.description('IDs of the perks/runes assigned.'),
  ),
  perkStyle: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Primary runes path'),
  ),
  perkSubStyle: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Secondary runes path'),
  ),
})

export type SpectatorV5Perks = v.InferOutput<typeof SpectatorV5PerksSchema>

export const SpectatorV5GameCustomizationObjectSchema = v.object({
  category: v.pipe(v.string(), v.description('Category identifier for Game Customization')),
  content: v.pipe(v.string(), v.description('Game Customization content')),
})

export type SpectatorV5GameCustomizationObject = v.InferOutput<
  typeof SpectatorV5GameCustomizationObjectSchema
>

export const SpectatorV5CurrentGameParticipantSchema = v.object({
  championId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the champion played by this participant'),
  ),
  perks: v.optional(
    v.pipe(SpectatorV5PerksSchema, v.description('Perks/Runes Reforged Information')),
  ),
  profileIconId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the profile icon used by this participant'),
  ),
  bot: v.pipe(
    v.boolean(),
    v.description('Flag indicating whether or not this participant is a bot'),
  ),
  teamId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description("The team ID of this participant, indicating the participant's team"),
  ),
  puuid: v.optional(
    v.pipe(
      v.string(),
      v.description('The encrypted puuid of this participant. null when the player is anonym.'),
    ),
  ),
  spell1Id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the first summoner spell used by this participant'),
  ),
  spell2Id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the second summoner spell used by this participant'),
  ),
  gameCustomizationObjects: v.pipe(
    v.array(SpectatorV5GameCustomizationObjectSchema),
    v.description('List of Game Customizations'),
  ),
  riotId: v.optional(v.string()),
})

export type SpectatorV5CurrentGameParticipant = v.InferOutput<
  typeof SpectatorV5CurrentGameParticipantSchema
>

export const SpectatorV5CurrentGameInfoSchema = v.object({
  gameId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the game'),
  ),
  gameType: v.pipe(v.string(), v.description('The game type')),
  gameStartTime: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The game start time represented in epoch milliseconds'),
  ),
  mapId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the map'),
  ),
  gameLength: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The amount of time in seconds that has passed since the game started'),
  ),
  platformId: v.pipe(
    v.string(),
    v.description('The ID of the platform on which the game is being played'),
  ),
  gameMode: v.pipe(v.string(), v.description('The game mode')),
  bannedChampions: v.pipe(
    v.array(SpectatorV5BannedChampionSchema),
    v.description('Banned champion information'),
  ),
  gameQueueConfigId: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The queue type (queue types are documented on the Game Constants page)'),
    ),
  ),
  observers: v.pipe(SpectatorV5ObserverSchema, v.description('The observer information')),
  participants: v.pipe(
    v.array(SpectatorV5CurrentGameParticipantSchema),
    v.description('The participant information'),
  ),
})

export type SpectatorV5CurrentGameInfo = v.InferOutput<typeof SpectatorV5CurrentGameInfoSchema>

export const SummonerV4SummonerDTOSchema = v.pipe(
  v.object({
    profileIconId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID of the summoner icon associated with the summoner.'),
    ),
    revisionDate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
      ),
    ),
    puuid: v.pipe(v.string(), v.description('Encrypted PUUID. Exact length of 78 characters.')),
    summonerLevel: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Summoner level associated with the summoner.'),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
        ),
      ),
    ),
  }),
  v.description('represents a summoner'),
)

export type SummonerV4SummonerDTO = v.InferOutput<typeof SummonerV4SummonerDTOSchema>

export const TftLeagueV1MiniSeriesDTOSchema = v.object({
  losses: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  progress: v.string(),
  target: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  wins: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type TftLeagueV1MiniSeriesDTO = v.InferOutput<typeof TftLeagueV1MiniSeriesDTOSchema>

export const TftLeagueV1LeagueEntryDTOSchema = v.object({
  puuid: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
      ),
    ),
  ),
  leagueId: v.optional(
    v.pipe(v.string(), v.description('Not included for the RANKED_TFT_TURBO queueType.')),
  ),
  queueType: v.string(),
  ratedTier: v.optional(
    v.pipe(
      v.picklist(['ORANGE', 'PURPLE', 'BLUE', 'GREEN', 'GRAY']),
      v.description(
        'Only included for the RANKED_TFT_TURBO queueType.\n             (Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)',
      ),
    ),
  ),
  ratedRating: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Only included for the RANKED_TFT_TURBO queueType.'),
    ),
  ),
  tier: v.optional(
    v.pipe(v.string(), v.description('Not included for the RANKED_TFT_TURBO queueType.')),
  ),
  rank: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The player's division within a tier. Not included for the RANKED_TFT_TURBO queueType.",
      ),
    ),
  ),
  leaguePoints: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Not included for the RANKED_TFT_TURBO queueType.'),
    ),
  ),
  wins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('First placement.'),
  ),
  losses: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Second through eighth placement.'),
  ),
  hotStreak: v.optional(
    v.pipe(v.boolean(), v.description('Not included for the RANKED_TFT_TURBO queueType.')),
  ),
  veteran: v.optional(
    v.pipe(v.boolean(), v.description('Not included for the RANKED_TFT_TURBO queueType.')),
  ),
  freshBlood: v.optional(
    v.pipe(v.boolean(), v.description('Not included for the RANKED_TFT_TURBO queueType.')),
  ),
  inactive: v.optional(
    v.pipe(v.boolean(), v.description('Not included for the RANKED_TFT_TURBO queueType.')),
  ),
  miniSeries: v.optional(
    v.pipe(
      TftLeagueV1MiniSeriesDTOSchema,
      v.description('Not included for the RANKED_TFT_TURBO queueType.'),
    ),
  ),
})

export type TftLeagueV1LeagueEntryDTO = v.InferOutput<typeof TftLeagueV1LeagueEntryDTOSchema>

export const TftLeagueV1LeagueItemDTOSchema = v.object({
  freshBlood: v.boolean(),
  wins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('First placement.'),
  ),
  miniSeries: v.optional(TftLeagueV1MiniSeriesDTOSchema),
  inactive: v.boolean(),
  veteran: v.boolean(),
  hotStreak: v.boolean(),
  rank: v.string(),
  leaguePoints: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  losses: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Second through eighth placement.'),
  ),
  puuid: v.pipe(v.string(), v.description("Player's encrypted puuid.")),
})

export type TftLeagueV1LeagueItemDTO = v.InferOutput<typeof TftLeagueV1LeagueItemDTOSchema>

export const TftLeagueV1LeagueListDTOSchema = v.object({
  leagueId: v.optional(v.string()),
  entries: v.array(TftLeagueV1LeagueItemDTOSchema),
  tier: v.string(),
  name: v.optional(v.string()),
  queue: v.optional(v.string()),
})

export type TftLeagueV1LeagueListDTO = v.InferOutput<typeof TftLeagueV1LeagueListDTOSchema>

export const TftLeagueV1TopRatedLadderEntryDtoSchema = v.object({
  puuid: v.pipe(v.string(), v.description("Player's encrypted puuid.")),
  ratedTier: v.pipe(
    v.picklist(['ORANGE', 'PURPLE', 'BLUE', 'GREEN', 'GRAY']),
    v.description('(Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)'),
  ),
  ratedRating: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  wins: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('First placement.'),
  ),
  previousUpdateLadderPosition: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
})

export type TftLeagueV1TopRatedLadderEntryDto = v.InferOutput<
  typeof TftLeagueV1TopRatedLadderEntryDtoSchema
>

export const TftMatchV1MetadataDtoSchema = v.object({
  data_version: v.pipe(v.string(), v.description('Match data version.')),
  match_id: v.pipe(v.string(), v.description('Match id.')),
  participants: v.pipe(v.array(v.string()), v.description('A list of participant PUUIDs.')),
})

export type TftMatchV1MetadataDto = v.InferOutput<typeof TftMatchV1MetadataDtoSchema>

export const TftMatchV1CompanionDtoSchema = v.object({
  content_ID: v.string(),
  item_ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  skin_ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  species: v.string(),
})

export type TftMatchV1CompanionDto = v.InferOutput<typeof TftMatchV1CompanionDtoSchema>

export const TftMatchV1TraitDtoSchema = v.object({
  name: v.pipe(v.string(), v.description('Trait name.')),
  num_units: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Number of units with this trait.'),
  ),
  style: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Current style for this trait. (0 = No style, 1 = Bronze, 2 = Silver, 3 = Gold, 4 = Chromatic)',
      ),
    ),
  ),
  tier_current: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Current active tier for the trait.'),
  ),
  tier_total: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total tiers for the trait.'),
    ),
  ),
})

export type TftMatchV1TraitDto = v.InferOutput<typeof TftMatchV1TraitDtoSchema>

export const TftMatchV1UnitDtoSchema = v.object({
  items: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        "A list of the unit's items. Please refer to the Teamfight Tactics documentation for item ids.",
      ),
    ),
  ),
  character_id: v.pipe(
    v.string(),
    v.description('This field was introduced in patch 9.22 with data_version 2.'),
  ),
  itemNames: v.optional(v.array(v.string())),
  chosen: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'If a unit is chosen as part of the Fates set mechanic, the chosen trait will be indicated by this field. Otherwise this field is excluded from the response.',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description('Unit name. This field is often left blank.')),
  rarity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description("Unit rarity. This doesn't equate to the unit cost."),
  ),
  tier: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Unit tier.'),
  ),
})

export type TftMatchV1UnitDto = v.InferOutput<typeof TftMatchV1UnitDtoSchema>

export const TftMatchV1ParticipantMissionsDtoSchema = v.partial(
  v.object({
    Assists: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    DamageDealt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    DamageDealtToObjectives: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    DamageDealtToTurrets: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    DamageTaken: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    DoubleKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    GoldEarned: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    GoldSpent: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    InhibitorsDestroyed: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    Kills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    LargestKillingSpree: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    LargestMultiKill: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    MagicDamageDealt: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    MagicDamageDealtToChampions: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    NeutralMinionsKilledTeamJungle: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    PhysicalDamageDealt: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    PhysicalDamageTaken: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    PlayerScore0: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PlayerScore1: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PlayerScore2: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PlayerScore3: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PlayerScore4: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PlayerScore5: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PlayerScore6: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PlayerScore9: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PlayerScore10: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PlayerScore11: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    QuadraKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Spell1Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Spell2Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Spell3Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Spell4Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SummonerSpell1Casts: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    TimeCCOthers: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    TotalMinionsKilled: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    TrueDamageDealtToChampions: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    UnrealKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    VisionScore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    WardsKilled: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Deaths: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    KillingSprees: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    MagicDamageTaken: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    PentaKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PhysicalDamageDealtToChampions: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    TotalDamageDealtToChampions: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    TripleKills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    TrueDamageDealt: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    TrueDamageTaken: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type TftMatchV1ParticipantMissionsDto = v.InferOutput<
  typeof TftMatchV1ParticipantMissionsDtoSchema
>

export const TftMatchV1ParticipantDtoSchema = v.object({
  companion: v.pipe(TftMatchV1CompanionDtoSchema, v.description("Participant's companion.")),
  gold_left: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Gold left after participant was eliminated.'),
  ),
  last_round: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The round the participant was eliminated in. Note: If the player was eliminated in stage 2-1 their last_round would be 5.',
    ),
  ),
  level: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Participant Little Legend level. Note: This is not the number of active units.'),
  ),
  placement: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Participant placement upon elimination.'),
  ),
  players_eliminated: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Number of players the participant eliminated.'),
  ),
  puuid: v.string(),
  riotIdGameName: v.optional(v.string()),
  riotIdTagline: v.optional(v.string()),
  time_eliminated: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('The number of seconds before the participant was eliminated.'),
  ),
  total_damage_to_players: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Damage the participant dealt to other players.'),
  ),
  traits: v.pipe(
    v.array(TftMatchV1TraitDtoSchema),
    v.description("A complete list of traits for the participant's active units."),
  ),
  units: v.pipe(
    v.array(TftMatchV1UnitDtoSchema),
    v.description('A list of active units for the participant.'),
  ),
  win: v.optional(v.boolean()),
  augments: v.optional(v.array(v.string())),
  partner_group_id: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  missions: v.optional(TftMatchV1ParticipantMissionsDtoSchema),
  skill_tree: v.optional(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  ),
  pve_score: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  pve_wonrun: v.optional(v.boolean()),
})

export type TftMatchV1ParticipantDto = v.InferOutput<typeof TftMatchV1ParticipantDtoSchema>

export const TftMatchV1InfoDtoSchema = v.object({
  endOfGameResult: v.optional(v.string()),
  gameCreation: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  gameId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  game_datetime: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Unix timestamp.'),
  ),
  game_length: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Game length in seconds.'),
  ),
  game_version: v.pipe(v.string(), v.description('Game client version.')),
  game_variation: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated. Game variation key. Game variations documented in TFT static data.',
      ),
    ),
  ),
  mapId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  participants: v.array(TftMatchV1ParticipantDtoSchema),
  queue_id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Please refer to the League of Legends documentation.'),
  ),
  queueId: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Please refer to the League of Legends documentation.'),
    ),
  ),
  tft_game_type: v.optional(v.string()),
  tft_set_core_name: v.optional(v.string()),
  tft_set_number: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Teamfight Tactics set number.'),
  ),
})

export type TftMatchV1InfoDto = v.InferOutput<typeof TftMatchV1InfoDtoSchema>

export const TftMatchV1MatchDtoSchema = v.object({
  metadata: v.pipe(TftMatchV1MetadataDtoSchema, v.description('Match metadata.')),
  info: v.pipe(TftMatchV1InfoDtoSchema, v.description('Match info.')),
})

export type TftMatchV1MatchDto = v.InferOutput<typeof TftMatchV1MatchDtoSchema>

export const TftStatusV1ContentDtoSchema = v.object({ locale: v.string(), content: v.string() })

export type TftStatusV1ContentDto = v.InferOutput<typeof TftStatusV1ContentDtoSchema>

export const TftStatusV1UpdateDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  author: v.string(),
  publish: v.boolean(),
  publish_locations: v.pipe(
    v.array(v.picklist(['riotclient', 'riotstatus', 'game'])),
    v.description('(Legal values: riotclient, riotstatus, game)'),
  ),
  translations: v.array(TftStatusV1ContentDtoSchema),
  created_at: v.string(),
  updated_at: v.string(),
})

export type TftStatusV1UpdateDto = v.InferOutput<typeof TftStatusV1UpdateDtoSchema>

export const TftStatusV1StatusDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  maintenance_status: v.pipe(
    v.picklist(['scheduled', 'in_progress', 'complete']),
    v.description('(Legal values:  scheduled,  in_progress,  complete)'),
  ),
  incident_severity: v.pipe(
    v.picklist(['info', 'warning', 'critical']),
    v.description('(Legal values:  info,  warning,  critical)'),
  ),
  titles: v.array(TftStatusV1ContentDtoSchema),
  updates: v.array(TftStatusV1UpdateDtoSchema),
  created_at: v.string(),
  archive_at: v.string(),
  updated_at: v.string(),
  platforms: v.pipe(
    v.array(v.picklist(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch'])),
    v.description('(Legal values: windows, macos, android, ios, ps4, xbone, switch)'),
  ),
})

export type TftStatusV1StatusDto = v.InferOutput<typeof TftStatusV1StatusDtoSchema>

export const TftStatusV1PlatformDataDtoSchema = v.object({
  id: v.string(),
  name: v.string(),
  locales: v.array(v.string()),
  maintenances: v.array(TftStatusV1StatusDtoSchema),
  incidents: v.array(TftStatusV1StatusDtoSchema),
})

export type TftStatusV1PlatformDataDto = v.InferOutput<typeof TftStatusV1PlatformDataDtoSchema>

export const TftSummonerV1SummonerDTOSchema = v.pipe(
  v.object({
    puuid: v.pipe(v.string(), v.description('Encrypted PUUID. Exact length of 78 characters.')),
    profileIconId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID of the summoner icon associated with the summoner.'),
    ),
    revisionDate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
      ),
    ),
    summonerLevel: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Summoner level associated with the summoner.'),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
        ),
      ),
    ),
  }),
  v.description('represents a summoner'),
)

export type TftSummonerV1SummonerDTO = v.InferOutput<typeof TftSummonerV1SummonerDTOSchema>

export const TournamentStubV5TournamentCodeParametersV5Schema = v.object({
  allowedParticipants: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
      ),
    ),
  ),
  teamSize: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(5),
    ),
    v.description('The team size of the game. Valid values are 1-5.'),
  ),
  pickType: v.pipe(
    v.picklist(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT']),
    v.description(
      'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
    ),
  ),
  mapType: v.pipe(
    v.picklist(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC']),
    v.description(
      'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
    ),
  ),
  spectatorType: v.pipe(
    v.picklist(['NONE', 'LOBBYONLY', 'ALL']),
    v.description(
      'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
    ),
  ),
  enoughPlayers: v.pipe(
    v.boolean(),
    v.description('Checks if allowed participants are enough to make full teams.'),
  ),
})

export type TournamentStubV5TournamentCodeParametersV5 = v.InferOutput<
  typeof TournamentStubV5TournamentCodeParametersV5Schema
>

export const TournamentStubV5TournamentCodeV5DTOSchema = v.object({
  code: v.pipe(v.string(), v.description('The tournament code.')),
  lobbyName: v.pipe(v.string(), v.description('The lobby name for the tournament code game.')),
  metaData: v.pipe(v.string(), v.description('The metadata for tournament code.')),
  password: v.pipe(v.string(), v.description('The password for the tournament code game.')),
  teamSize: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The team size for the tournament code game.'),
  ),
  providerId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description("The provider's ID."),
  ),
  pickType: v.pipe(v.string(), v.description('The pick mode for tournament code game.')),
  tournamentId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description("The tournament's ID."),
  ),
  id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description("The tournament code's ID."),
  ),
  region: v.pipe(
    v.picklist(['BR', 'EUNE', 'EUW', 'JP', 'LAN', 'LAS', 'NA', 'OCE', 'PBE', 'RU', 'TR', 'KR']),
    v.description(
      "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)",
    ),
  ),
  map: v.pipe(v.string(), v.description('The game map for the tournament code game')),
  participants: v.pipe(
    v.array(v.string()),
    v.description('The puuids of the participants (Encrypted)'),
  ),
})

export type TournamentStubV5TournamentCodeV5DTO = v.InferOutput<
  typeof TournamentStubV5TournamentCodeV5DTOSchema
>

export const TournamentStubV5LobbyEventV5DTOSchema = v.object({
  timestamp: v.pipe(v.string(), v.description('Timestamp from the event')),
  eventType: v.pipe(v.string(), v.description('The type of event that was triggered')),
  puuid: v.pipe(v.string(), v.description('The puuid that triggered the event (Encrypted)')),
})

export type TournamentStubV5LobbyEventV5DTO = v.InferOutput<
  typeof TournamentStubV5LobbyEventV5DTOSchema
>

export const TournamentStubV5LobbyEventV5DTOWrapperSchema = v.object({
  eventList: v.array(TournamentStubV5LobbyEventV5DTOSchema),
})

export type TournamentStubV5LobbyEventV5DTOWrapper = v.InferOutput<
  typeof TournamentStubV5LobbyEventV5DTOWrapperSchema
>

export const TournamentStubV5ProviderRegistrationParametersV5Schema = v.object({
  region: v.pipe(
    v.picklist(['BR', 'EUNE', 'EUW', 'JP', 'LAN', 'LAS', 'NA', 'OCE', 'PBE', 'RU', 'TR', 'KR']),
    v.description(
      'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)',
    ),
  ),
  url: v.pipe(
    v.string(),
    v.description(
      "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
    ),
  ),
})

export type TournamentStubV5ProviderRegistrationParametersV5 = v.InferOutput<
  typeof TournamentStubV5ProviderRegistrationParametersV5Schema
>

export const TournamentStubV5TournamentRegistrationParametersV5Schema = v.object({
  providerId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The provider ID to specify the regional registered provider data to associate this tournament.',
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.description('The optional name of the tournament.'))),
})

export type TournamentStubV5TournamentRegistrationParametersV5 = v.InferOutput<
  typeof TournamentStubV5TournamentRegistrationParametersV5Schema
>

export const TournamentV5TournamentCodeParametersV5Schema = v.object({
  allowedParticipants: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
      ),
    ),
  ),
  teamSize: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(5),
    ),
    v.description('The team size of the game. Valid values are 1-5.'),
  ),
  pickType: v.pipe(
    v.picklist(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT']),
    v.description(
      'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
    ),
  ),
  mapType: v.pipe(
    v.picklist(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC']),
    v.description(
      'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
    ),
  ),
  spectatorType: v.pipe(
    v.picklist(['NONE', 'LOBBYONLY', 'ALL']),
    v.description(
      'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
    ),
  ),
  enoughPlayers: v.pipe(
    v.boolean(),
    v.description('Checks if allowed participants are enough to make full teams.'),
  ),
})

export type TournamentV5TournamentCodeParametersV5 = v.InferOutput<
  typeof TournamentV5TournamentCodeParametersV5Schema
>

export const TournamentV5TournamentCodeV5DTOSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description("The tournament code's ID."),
  ),
  providerId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description("The provider's ID."),
  ),
  tournamentId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description("The tournament's ID."),
  ),
  code: v.pipe(v.string(), v.description('The tournament code.')),
  region: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)",
    ),
  ),
  map: v.pipe(v.string(), v.description('The game map for the tournament code game')),
  teamSize: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The team size for the tournament code game.'),
  ),
  spectators: v.pipe(v.string(), v.description('The spectator mode for the tournament code game.')),
  pickType: v.pipe(v.string(), v.description('The pick mode for tournament code game.')),
  lobbyName: v.pipe(v.string(), v.description('The lobby name for the tournament code game.')),
  password: v.pipe(v.string(), v.description('The password for the tournament code game.')),
  metaData: v.pipe(v.string(), v.description('The metadata for tournament code.')),
  participants: v.pipe(
    v.array(v.string()),
    v.description('The puuids of the participants (Encrypted)'),
  ),
})

export type TournamentV5TournamentCodeV5DTO = v.InferOutput<
  typeof TournamentV5TournamentCodeV5DTOSchema
>

export const TournamentV5TournamentCodeUpdateParametersV5Schema = v.object({
  allowedParticipants: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
      ),
    ),
  ),
  pickType: v.pipe(
    v.picklist(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT']),
    v.description(
      'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
    ),
  ),
  mapType: v.pipe(
    v.picklist(['SUMMONERS_RIFT', 'HOWLING_ABYSS']),
    v.description('The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)'),
  ),
  spectatorType: v.pipe(
    v.picklist(['NONE', 'LOBBYONLY', 'ALL']),
    v.description('The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)'),
  ),
})

export type TournamentV5TournamentCodeUpdateParametersV5 = v.InferOutput<
  typeof TournamentV5TournamentCodeUpdateParametersV5Schema
>

export const TournamentV5TournamentTeamV5Schema = v.object({
  puuid: v.pipe(v.string(), v.description('Player Unique UUID (Encrypted)')),
})

export type TournamentV5TournamentTeamV5 = v.InferOutput<typeof TournamentV5TournamentTeamV5Schema>

export const TournamentV5TournamentGamesV5Schema = v.object({
  startTime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  winningTeam: v.array(TournamentV5TournamentTeamV5Schema),
  losingTeam: v.array(TournamentV5TournamentTeamV5Schema),
  shortCode: v.pipe(v.string(), v.description('Tournament Code')),
  metaData: v.optional(v.pipe(v.string(), v.description('Metadata for the TournamentCode'))),
  gameId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  gameName: v.string(),
  gameType: v.string(),
  gameMap: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Game Map ID'),
  ),
  gameMode: v.string(),
  region: v.pipe(v.string(), v.description('Region of the game')),
})

export type TournamentV5TournamentGamesV5 = v.InferOutput<
  typeof TournamentV5TournamentGamesV5Schema
>

export const TournamentV5LobbyEventV5DTOSchema = v.object({
  timestamp: v.pipe(v.string(), v.description('Timestamp from the event')),
  eventType: v.pipe(v.string(), v.description('The type of event that was triggered')),
  puuid: v.pipe(v.string(), v.description('The puuid that triggered the event (Encrypted)')),
})

export type TournamentV5LobbyEventV5DTO = v.InferOutput<typeof TournamentV5LobbyEventV5DTOSchema>

export const TournamentV5LobbyEventV5DTOWrapperSchema = v.object({
  eventList: v.array(TournamentV5LobbyEventV5DTOSchema),
})

export type TournamentV5LobbyEventV5DTOWrapper = v.InferOutput<
  typeof TournamentV5LobbyEventV5DTOWrapperSchema
>

export const TournamentV5ProviderRegistrationParametersV5Schema = v.object({
  region: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)',
    ),
  ),
  url: v.pipe(
    v.string(),
    v.description(
      "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
    ),
  ),
})

export type TournamentV5ProviderRegistrationParametersV5 = v.InferOutput<
  typeof TournamentV5ProviderRegistrationParametersV5Schema
>

export const TournamentV5TournamentRegistrationParametersV5Schema = v.object({
  providerId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The provider ID to specify the regional registered provider data to associate this tournament.',
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.description('The optional name of the tournament.'))),
})

export type TournamentV5TournamentRegistrationParametersV5 = v.InferOutput<
  typeof TournamentV5TournamentRegistrationParametersV5Schema
>

export const ValConsoleMatchV1MatchInfoDtoSchema = v.object({
  matchId: v.string(),
  mapId: v.string(),
  gameLengthMillis: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  gameStartMillis: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  provisioningFlowId: v.string(),
  isCompleted: v.boolean(),
  customGameName: v.string(),
  queueId: v.string(),
  gameMode: v.string(),
  isRanked: v.boolean(),
  seasonId: v.string(),
})

export type ValConsoleMatchV1MatchInfoDto = v.InferOutput<
  typeof ValConsoleMatchV1MatchInfoDtoSchema
>

export const ValConsoleMatchV1AbilityCastsDtoSchema = v.object({
  grenadeCasts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ability1Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ability2Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ultimateCasts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ValConsoleMatchV1AbilityCastsDto = v.InferOutput<
  typeof ValConsoleMatchV1AbilityCastsDtoSchema
>

export const ValConsoleMatchV1PlayerStatsDtoSchema = v.object({
  score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  roundsPlayed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  kills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  deaths: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  assists: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  playtimeMillis: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  abilityCasts: v.optional(ValConsoleMatchV1AbilityCastsDtoSchema),
})

export type ValConsoleMatchV1PlayerStatsDto = v.InferOutput<
  typeof ValConsoleMatchV1PlayerStatsDtoSchema
>

export const ValConsoleMatchV1PlayerDtoSchema = v.object({
  puuid: v.string(),
  gameName: v.string(),
  tagLine: v.string(),
  teamId: v.string(),
  partyId: v.string(),
  characterId: v.optional(v.string()),
  stats: v.optional(ValConsoleMatchV1PlayerStatsDtoSchema),
  competitiveTier: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  playerCard: v.string(),
  playerTitle: v.string(),
})

export type ValConsoleMatchV1PlayerDto = v.InferOutput<typeof ValConsoleMatchV1PlayerDtoSchema>

export const ValConsoleMatchV1CoachDtoSchema = v.object({ puuid: v.string(), teamId: v.string() })

export type ValConsoleMatchV1CoachDto = v.InferOutput<typeof ValConsoleMatchV1CoachDtoSchema>

export const ValConsoleMatchV1TeamDtoSchema = v.object({
  teamId: v.pipe(
    v.string(),
    v.description(
      'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
    ),
  ),
  won: v.boolean(),
  roundsPlayed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  roundsWon: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  numPoints: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Team points scored. Number of kills in deathmatch.'),
  ),
})

export type ValConsoleMatchV1TeamDto = v.InferOutput<typeof ValConsoleMatchV1TeamDtoSchema>

export const ValConsoleMatchV1LocationDtoSchema = v.object({
  x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ValConsoleMatchV1LocationDto = v.InferOutput<typeof ValConsoleMatchV1LocationDtoSchema>

export const ValConsoleMatchV1PlayerLocationsDtoSchema = v.object({
  puuid: v.string(),
  viewRadians: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
  location: ValConsoleMatchV1LocationDtoSchema,
})

export type ValConsoleMatchV1PlayerLocationsDto = v.InferOutput<
  typeof ValConsoleMatchV1PlayerLocationsDtoSchema
>

export const ValConsoleMatchV1FinishingDamageDtoSchema = v.object({
  damageType: v.string(),
  damageItem: v.string(),
  isSecondaryFireMode: v.boolean(),
})

export type ValConsoleMatchV1FinishingDamageDto = v.InferOutput<
  typeof ValConsoleMatchV1FinishingDamageDtoSchema
>

export const ValConsoleMatchV1KillDtoSchema = v.object({
  timeSinceGameStartMillis: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  timeSinceRoundStartMillis: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  killer: v.pipe(v.string(), v.description('PUUID')),
  victim: v.pipe(v.string(), v.description('PUUID')),
  victimLocation: ValConsoleMatchV1LocationDtoSchema,
  assistants: v.pipe(v.array(v.string()), v.description('List of PUUIDs')),
  playerLocations: v.array(ValConsoleMatchV1PlayerLocationsDtoSchema),
  finishingDamage: ValConsoleMatchV1FinishingDamageDtoSchema,
})

export type ValConsoleMatchV1KillDto = v.InferOutput<typeof ValConsoleMatchV1KillDtoSchema>

export const ValConsoleMatchV1DamageDtoSchema = v.object({
  receiver: v.pipe(v.string(), v.description('PUUID')),
  damage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  legshots: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  bodyshots: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  headshots: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ValConsoleMatchV1DamageDto = v.InferOutput<typeof ValConsoleMatchV1DamageDtoSchema>

export const ValConsoleMatchV1EconomyDtoSchema = v.object({
  loadoutValue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  weapon: v.string(),
  armor: v.string(),
  remaining: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  spent: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ValConsoleMatchV1EconomyDto = v.InferOutput<typeof ValConsoleMatchV1EconomyDtoSchema>

export const ValConsoleMatchV1AbilityDtoSchema = v.partial(
  v.object({
    grenadeEffects: v.string(),
    ability1Effects: v.string(),
    ability2Effects: v.string(),
    ultimateEffects: v.string(),
  }),
)

export type ValConsoleMatchV1AbilityDto = v.InferOutput<typeof ValConsoleMatchV1AbilityDtoSchema>

export const ValConsoleMatchV1PlayerRoundStatsDtoSchema = v.object({
  puuid: v.string(),
  kills: v.array(ValConsoleMatchV1KillDtoSchema),
  damage: v.array(ValConsoleMatchV1DamageDtoSchema),
  score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  economy: ValConsoleMatchV1EconomyDtoSchema,
  ability: ValConsoleMatchV1AbilityDtoSchema,
})

export type ValConsoleMatchV1PlayerRoundStatsDto = v.InferOutput<
  typeof ValConsoleMatchV1PlayerRoundStatsDtoSchema
>

export const ValConsoleMatchV1RoundResultDtoSchema = v.object({
  roundNum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  roundResult: v.string(),
  roundCeremony: v.string(),
  winningTeam: v.string(),
  bombPlanter: v.optional(v.pipe(v.string(), v.description('PUUID of player'))),
  bombDefuser: v.optional(v.pipe(v.string(), v.description('PUUID of player'))),
  plantRoundTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  plantPlayerLocations: v.optional(v.array(ValConsoleMatchV1PlayerLocationsDtoSchema)),
  plantLocation: ValConsoleMatchV1LocationDtoSchema,
  plantSite: v.string(),
  defuseRoundTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  defusePlayerLocations: v.optional(v.array(ValConsoleMatchV1PlayerLocationsDtoSchema)),
  defuseLocation: ValConsoleMatchV1LocationDtoSchema,
  playerStats: v.array(ValConsoleMatchV1PlayerRoundStatsDtoSchema),
  roundResultCode: v.string(),
})

export type ValConsoleMatchV1RoundResultDto = v.InferOutput<
  typeof ValConsoleMatchV1RoundResultDtoSchema
>

export const ValConsoleMatchV1MatchDtoSchema = v.object({
  matchInfo: ValConsoleMatchV1MatchInfoDtoSchema,
  players: v.array(ValConsoleMatchV1PlayerDtoSchema),
  coaches: v.array(ValConsoleMatchV1CoachDtoSchema),
  teams: v.optional(v.array(ValConsoleMatchV1TeamDtoSchema)),
  roundResults: v.optional(v.array(ValConsoleMatchV1RoundResultDtoSchema)),
})

export type ValConsoleMatchV1MatchDto = v.InferOutput<typeof ValConsoleMatchV1MatchDtoSchema>

export const ValConsoleMatchV1MatchlistEntryDtoSchema = v.object({
  matchId: v.string(),
  gameStartTimeMillis: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  queueId: v.string(),
})

export type ValConsoleMatchV1MatchlistEntryDto = v.InferOutput<
  typeof ValConsoleMatchV1MatchlistEntryDtoSchema
>

export const ValConsoleMatchV1MatchlistDtoSchema = v.object({
  puuid: v.string(),
  history: v.array(ValConsoleMatchV1MatchlistEntryDtoSchema),
})

export type ValConsoleMatchV1MatchlistDto = v.InferOutput<
  typeof ValConsoleMatchV1MatchlistDtoSchema
>

export const ValConsoleMatchV1RecentMatchesDtoSchema = v.object({
  currentTime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  matchIds: v.pipe(v.array(v.string()), v.description('A list of recent match ids.')),
})

export type ValConsoleMatchV1RecentMatchesDto = v.InferOutput<
  typeof ValConsoleMatchV1RecentMatchesDtoSchema
>

export const ValConsoleRankedV1PlayerDtoSchema = v.object({
  puuid: v.optional(
    v.pipe(
      v.string(),
      v.description('This field may be omitted if the player has been anonymized.'),
    ),
  ),
  gameName: v.optional(
    v.pipe(
      v.string(),
      v.description('This field may be omitted if the player has been anonymized.'),
    ),
  ),
  tagLine: v.optional(
    v.pipe(
      v.string(),
      v.description('This field may be omitted if the player has been anonymized.'),
    ),
  ),
  leaderboardRank: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  rankedRating: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  numberOfWins: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ValConsoleRankedV1PlayerDto = v.InferOutput<typeof ValConsoleRankedV1PlayerDtoSchema>

export const ValConsoleRankedV1TierDtoSchema = v.pipe(
  v.partial(v.object({})),
  v.description('UNKNOWN TYPE.'),
)

export type ValConsoleRankedV1TierDto = v.InferOutput<typeof ValConsoleRankedV1TierDtoSchema>

export const ValConsoleRankedV1LeaderboardDtoSchema = v.object({
  actId: v.pipe(
    v.string(),
    v.description(
      'The act id for the given leaderboard. Act ids can be found using the val-content API.',
    ),
  ),
  totalPlayers: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The total number of players in the leaderboard.'),
  ),
  query: v.optional(v.string()),
  shard: v.pipe(v.string(), v.description('The shard for the given leaderboard.')),
  players: v.array(ValConsoleRankedV1PlayerDtoSchema),
  tierDetails: v.optional(v.array(ValConsoleRankedV1TierDtoSchema)),
})

export type ValConsoleRankedV1LeaderboardDto = v.InferOutput<
  typeof ValConsoleRankedV1LeaderboardDtoSchema
>

export const ValContentV1LocalizedNamesDtoSchema = v.object({
  'ar-AE': v.string(),
  'de-DE': v.string(),
  'en-GB': v.optional(v.string()),
  'en-US': v.string(),
  'es-ES': v.string(),
  'es-MX': v.string(),
  'fr-FR': v.string(),
  'id-ID': v.string(),
  'it-IT': v.string(),
  'ja-JP': v.string(),
  'ko-KR': v.string(),
  'pl-PL': v.string(),
  'pt-BR': v.string(),
  'ru-RU': v.string(),
  'th-TH': v.string(),
  'tr-TR': v.string(),
  'vi-VN': v.string(),
  'zh-CN': v.string(),
  'zh-TW': v.string(),
})

export type ValContentV1LocalizedNamesDto = v.InferOutput<
  typeof ValContentV1LocalizedNamesDtoSchema
>

export const ValContentV1ContentItemDtoSchema = v.object({
  name: v.string(),
  localizedNames: v.optional(
    v.pipe(
      ValContentV1LocalizedNamesDtoSchema,
      v.description('This field is excluded from the response when a locale is set'),
    ),
  ),
  id: v.string(),
  assetName: v.string(),
  assetPath: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This field is only included for maps and game modes. These values are used in the match response.',
      ),
    ),
  ),
})

export type ValContentV1ContentItemDto = v.InferOutput<typeof ValContentV1ContentItemDtoSchema>

export const ValContentV1ActDtoSchema = v.object({
  name: v.string(),
  localizedNames: v.optional(
    v.pipe(
      ValContentV1LocalizedNamesDtoSchema,
      v.description('This field is excluded from the response when a locale is set'),
    ),
  ),
  id: v.string(),
  isActive: v.boolean(),
  parentId: v.optional(v.string()),
  type: v.optional(v.string()),
})

export type ValContentV1ActDto = v.InferOutput<typeof ValContentV1ActDtoSchema>

export const ValContentV1ContentDtoSchema = v.object({
  version: v.string(),
  characters: v.array(ValContentV1ContentItemDtoSchema),
  maps: v.array(ValContentV1ContentItemDtoSchema),
  chromas: v.array(ValContentV1ContentItemDtoSchema),
  skins: v.array(ValContentV1ContentItemDtoSchema),
  skinLevels: v.array(ValContentV1ContentItemDtoSchema),
  equips: v.array(ValContentV1ContentItemDtoSchema),
  gameModes: v.array(ValContentV1ContentItemDtoSchema),
  sprays: v.array(ValContentV1ContentItemDtoSchema),
  sprayLevels: v.array(ValContentV1ContentItemDtoSchema),
  charms: v.array(ValContentV1ContentItemDtoSchema),
  charmLevels: v.array(ValContentV1ContentItemDtoSchema),
  playerCards: v.array(ValContentV1ContentItemDtoSchema),
  playerTitles: v.array(ValContentV1ContentItemDtoSchema),
  acts: v.array(ValContentV1ActDtoSchema),
  ceremonies: v.optional(v.array(ValContentV1ContentItemDtoSchema)),
  totems: v.optional(v.array(ValContentV1ContentItemDtoSchema)),
})

export type ValContentV1ContentDto = v.InferOutput<typeof ValContentV1ContentDtoSchema>

export const ValMatchV1MatchInfoDtoSchema = v.object({
  matchId: v.string(),
  mapId: v.string(),
  gameVersion: v.string(),
  gameLengthMillis: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  region: v.string(),
  gameStartMillis: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  provisioningFlowId: v.string(),
  isCompleted: v.boolean(),
  customGameName: v.string(),
  queueId: v.string(),
  gameMode: v.string(),
  isRanked: v.boolean(),
  seasonId: v.string(),
  premierMatchInfo: v.object({}),
})

export type ValMatchV1MatchInfoDto = v.InferOutput<typeof ValMatchV1MatchInfoDtoSchema>

export const ValMatchV1AbilityCastsDtoSchema = v.object({
  grenadeCasts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ability1Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ability2Casts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ultimateCasts: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ValMatchV1AbilityCastsDto = v.InferOutput<typeof ValMatchV1AbilityCastsDtoSchema>

export const ValMatchV1PlayerStatsDtoSchema = v.object({
  score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  roundsPlayed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  kills: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  deaths: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  assists: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  playtimeMillis: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  abilityCasts: v.optional(ValMatchV1AbilityCastsDtoSchema),
})

export type ValMatchV1PlayerStatsDto = v.InferOutput<typeof ValMatchV1PlayerStatsDtoSchema>

export const ValMatchV1PlayerDtoSchema = v.object({
  puuid: v.string(),
  gameName: v.string(),
  tagLine: v.string(),
  teamId: v.string(),
  partyId: v.string(),
  characterId: v.optional(v.string()),
  stats: v.optional(ValMatchV1PlayerStatsDtoSchema),
  competitiveTier: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  isObserver: v.boolean(),
  playerCard: v.string(),
  playerTitle: v.string(),
  accountLevel: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ValMatchV1PlayerDto = v.InferOutput<typeof ValMatchV1PlayerDtoSchema>

export const ValMatchV1CoachDtoSchema = v.object({ puuid: v.string(), teamId: v.string() })

export type ValMatchV1CoachDto = v.InferOutput<typeof ValMatchV1CoachDtoSchema>

export const ValMatchV1TeamDtoSchema = v.object({
  teamId: v.pipe(
    v.string(),
    v.description(
      'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
    ),
  ),
  won: v.boolean(),
  roundsPlayed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  roundsWon: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  numPoints: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Team points scored. Number of kills in deathmatch.'),
  ),
})

export type ValMatchV1TeamDto = v.InferOutput<typeof ValMatchV1TeamDtoSchema>

export const ValMatchV1LocationDtoSchema = v.object({
  x: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  y: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ValMatchV1LocationDto = v.InferOutput<typeof ValMatchV1LocationDtoSchema>

export const ValMatchV1PlayerLocationsDtoSchema = v.object({
  puuid: v.string(),
  viewRadians: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
  location: ValMatchV1LocationDtoSchema,
})

export type ValMatchV1PlayerLocationsDto = v.InferOutput<typeof ValMatchV1PlayerLocationsDtoSchema>

export const ValMatchV1FinishingDamageDtoSchema = v.object({
  damageType: v.string(),
  damageItem: v.string(),
  isSecondaryFireMode: v.boolean(),
})

export type ValMatchV1FinishingDamageDto = v.InferOutput<typeof ValMatchV1FinishingDamageDtoSchema>

export const ValMatchV1KillDtoSchema = v.object({
  timeSinceGameStartMillis: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  timeSinceRoundStartMillis: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  killer: v.pipe(v.string(), v.description('PUUID')),
  victim: v.pipe(v.string(), v.description('PUUID')),
  victimLocation: ValMatchV1LocationDtoSchema,
  assistants: v.pipe(v.array(v.string()), v.description('List of PUUIDs')),
  playerLocations: v.array(ValMatchV1PlayerLocationsDtoSchema),
  finishingDamage: ValMatchV1FinishingDamageDtoSchema,
})

export type ValMatchV1KillDto = v.InferOutput<typeof ValMatchV1KillDtoSchema>

export const ValMatchV1DamageDtoSchema = v.object({
  receiver: v.pipe(v.string(), v.description('PUUID')),
  damage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  legshots: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  bodyshots: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  headshots: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ValMatchV1DamageDto = v.InferOutput<typeof ValMatchV1DamageDtoSchema>

export const ValMatchV1EconomyDtoSchema = v.object({
  loadoutValue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  weapon: v.string(),
  armor: v.string(),
  remaining: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  spent: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ValMatchV1EconomyDto = v.InferOutput<typeof ValMatchV1EconomyDtoSchema>

export const ValMatchV1AbilityDtoSchema = v.partial(
  v.object({
    grenadeEffects: v.string(),
    ability1Effects: v.string(),
    ability2Effects: v.string(),
    ultimateEffects: v.string(),
  }),
)

export type ValMatchV1AbilityDto = v.InferOutput<typeof ValMatchV1AbilityDtoSchema>

export const ValMatchV1PlayerRoundStatsDtoSchema = v.object({
  puuid: v.string(),
  kills: v.array(ValMatchV1KillDtoSchema),
  damage: v.array(ValMatchV1DamageDtoSchema),
  score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  economy: ValMatchV1EconomyDtoSchema,
  ability: ValMatchV1AbilityDtoSchema,
})

export type ValMatchV1PlayerRoundStatsDto = v.InferOutput<
  typeof ValMatchV1PlayerRoundStatsDtoSchema
>

export const ValMatchV1RoundResultDtoSchema = v.object({
  roundNum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  roundResult: v.string(),
  roundCeremony: v.string(),
  winningTeam: v.string(),
  winningTeamRole: v.string(),
  bombPlanter: v.optional(v.pipe(v.string(), v.description('PUUID of player'))),
  bombDefuser: v.optional(v.pipe(v.string(), v.description('PUUID of player'))),
  plantRoundTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  plantPlayerLocations: v.optional(v.array(ValMatchV1PlayerLocationsDtoSchema)),
  plantLocation: ValMatchV1LocationDtoSchema,
  plantSite: v.string(),
  defuseRoundTime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  defusePlayerLocations: v.optional(v.array(ValMatchV1PlayerLocationsDtoSchema)),
  defuseLocation: ValMatchV1LocationDtoSchema,
  playerStats: v.array(ValMatchV1PlayerRoundStatsDtoSchema),
  roundResultCode: v.string(),
})

export type ValMatchV1RoundResultDto = v.InferOutput<typeof ValMatchV1RoundResultDtoSchema>

export const ValMatchV1MatchDtoSchema = v.object({
  matchInfo: ValMatchV1MatchInfoDtoSchema,
  players: v.array(ValMatchV1PlayerDtoSchema),
  coaches: v.array(ValMatchV1CoachDtoSchema),
  teams: v.optional(v.array(ValMatchV1TeamDtoSchema)),
  roundResults: v.optional(v.array(ValMatchV1RoundResultDtoSchema)),
})

export type ValMatchV1MatchDto = v.InferOutput<typeof ValMatchV1MatchDtoSchema>

export const ValMatchV1MatchlistEntryDtoSchema = v.object({
  matchId: v.string(),
  gameStartTimeMillis: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  queueId: v.string(),
})

export type ValMatchV1MatchlistEntryDto = v.InferOutput<typeof ValMatchV1MatchlistEntryDtoSchema>

export const ValMatchV1MatchlistDtoSchema = v.object({
  puuid: v.string(),
  history: v.array(ValMatchV1MatchlistEntryDtoSchema),
})

export type ValMatchV1MatchlistDto = v.InferOutput<typeof ValMatchV1MatchlistDtoSchema>

export const ValMatchV1RecentMatchesDtoSchema = v.object({
  currentTime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  matchIds: v.pipe(v.array(v.string()), v.description('A list of recent match ids.')),
})

export type ValMatchV1RecentMatchesDto = v.InferOutput<typeof ValMatchV1RecentMatchesDtoSchema>

export const ValRankedV1PlayerDtoSchema = v.object({
  puuid: v.optional(
    v.pipe(
      v.string(),
      v.description('This field may be omitted if the player has been anonymized.'),
    ),
  ),
  gameName: v.optional(
    v.pipe(
      v.string(),
      v.description('This field may be omitted if the player has been anonymized.'),
    ),
  ),
  tagLine: v.optional(
    v.pipe(
      v.string(),
      v.description('This field may be omitted if the player has been anonymized.'),
    ),
  ),
  leaderboardRank: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  rankedRating: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  numberOfWins: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  competitiveTier: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  prefix: v.optional(v.string()),
  premierRosterType: v.string(),
})

export type ValRankedV1PlayerDto = v.InferOutput<typeof ValRankedV1PlayerDtoSchema>

export const ValRankedV1TierDetailDtoSchema = v.object({
  rankedRatingThreshold: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  startingPage: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  startingIndex: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ValRankedV1TierDetailDto = v.InferOutput<typeof ValRankedV1TierDetailDtoSchema>

export const ValRankedV1LeaderboardDtoSchema = v.object({
  shard: v.pipe(v.string(), v.description('The shard for the given leaderboard.')),
  actId: v.pipe(
    v.string(),
    v.description(
      'The act id for the given leaderboard. Act ids can be found using the val-content API.',
    ),
  ),
  totalPlayers: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The total number of players in the leaderboard.'),
  ),
  players: v.array(ValRankedV1PlayerDtoSchema),
  immortalStartingPage: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  immortalStartingIndex: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  topTierRRThreshold: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  tierDetails: v.optional(v.record(v.string(), ValRankedV1TierDetailDtoSchema)),
  startIndex: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  query: v.optional(v.string()),
})

export type ValRankedV1LeaderboardDto = v.InferOutput<typeof ValRankedV1LeaderboardDtoSchema>

export const ValStatusV1ContentDtoSchema = v.object({ locale: v.string(), content: v.string() })

export type ValStatusV1ContentDto = v.InferOutput<typeof ValStatusV1ContentDtoSchema>

export const ValStatusV1UpdateDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  author: v.string(),
  publish: v.boolean(),
  publish_locations: v.pipe(
    v.array(v.picklist(['riotclient', 'riotstatus', 'game'])),
    v.description('(Legal values: riotclient, riotstatus, game)'),
  ),
  translations: v.array(ValStatusV1ContentDtoSchema),
  created_at: v.string(),
  updated_at: v.string(),
})

export type ValStatusV1UpdateDto = v.InferOutput<typeof ValStatusV1UpdateDtoSchema>

export const ValStatusV1StatusDtoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  maintenance_status: v.pipe(
    v.picklist(['scheduled', 'in_progress', 'complete']),
    v.description('(Legal values:  scheduled,  in_progress,  complete)'),
  ),
  incident_severity: v.pipe(
    v.picklist(['info', 'warning', 'critical']),
    v.description('(Legal values:  info,  warning,  critical)'),
  ),
  titles: v.array(ValStatusV1ContentDtoSchema),
  updates: v.array(ValStatusV1UpdateDtoSchema),
  created_at: v.string(),
  archive_at: v.string(),
  updated_at: v.string(),
  platforms: v.pipe(
    v.array(v.picklist(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch'])),
    v.description('(Legal values: windows, macos, android, ios, ps4, xbone, switch)'),
  ),
})

export type ValStatusV1StatusDto = v.InferOutput<typeof ValStatusV1StatusDtoSchema>

export const ValStatusV1PlatformDataDtoSchema = v.object({
  id: v.string(),
  name: v.string(),
  locales: v.array(v.string()),
  maintenances: v.array(ValStatusV1StatusDtoSchema),
  incidents: v.array(ValStatusV1StatusDtoSchema),
})

export type ValStatusV1PlatformDataDto = v.InferOutput<typeof ValStatusV1PlatformDataDtoSchema>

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
  param: v.object({ puuid: v.string() }),
  response: AccountV1AccountDtoSchema,
})

export const getRiotAccountV1AccountsByRiotIdGameNameTagLineHandler = defineHandler({
  param: v.object({ tagLine: v.string(), gameName: v.string() }),
  response: AccountV1AccountDtoSchema,
})

export const getRiotAccountV1AccountsMeHandler = defineHandler({
  response: AccountV1AccountDtoSchema,
})

export const getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidHandler = defineHandler({
  param: v.object({ game: v.picklist(['val', 'lor', '2xko']), puuid: v.string() }),
  response: AccountV1ActiveShardDtoSchema,
})

export const getRiotAccountV1RegionByGameGameByPuuidPuuidHandler = defineHandler({
  param: v.object({ puuid: v.string(), game: v.picklist(['lol', 'tft']) }),
  response: AccountV1AccountRegionDTOSchema,
})

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: v.object({ encryptedPUUID: v.string() }),
  response: v.array(ChampionMasteryV4ChampionMasteryDtoSchema),
})

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdHandler =
  defineHandler({
    param: v.object({
      encryptedPUUID: v.string(),
      championId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
    response: ChampionMasteryV4ChampionMasteryDtoSchema,
  })

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopHandler =
  defineHandler({
    param: v.object({ encryptedPUUID: v.string() }),
    query: v.partial(
      v.object({
        count: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    response: v.array(ChampionMasteryV4ChampionMasteryDtoSchema),
  })

export const getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDHandler = defineHandler({
  param: v.object({ encryptedPUUID: v.string() }),
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getLolPlatformV3ChampionRotationsHandler = defineHandler({
  response: ChampionV3ChampionInfoSchema,
})

export const getLolClashV1PlayersByPuuidPuuidHandler = defineHandler({
  param: v.object({ puuid: v.string() }),
  response: v.array(ClashV1PlayerDtoSchema),
})

export const getLolClashV1TeamsTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: ClashV1TeamDtoSchema,
})

export const getLolClashV1TournamentsHandler = defineHandler({
  response: v.array(ClashV1TournamentDtoSchema),
})

export const getLolClashV1TournamentsByTeamTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: ClashV1TournamentDtoSchema,
})

export const getLolClashV1TournamentsTournamentIdHandler = defineHandler({
  param: v.object({
    tournamentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ClashV1TournamentDtoSchema,
})

export const getLolLeagueExpV4EntriesQueueTierDivisionHandler = defineHandler({
  param: v.object({
    queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_TFT', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
    tier: v.picklist([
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
    division: v.picklist(['I', 'II', 'III', 'IV']),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(LeagueExpV4LeagueEntryDTOSchema),
})

export const getLolLeagueV4ChallengerleaguesByQueueQueueHandler = defineHandler({
  param: v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
  response: LeagueV4LeagueListDTOSchema,
})

export const getLolLeagueV4EntriesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: v.object({ encryptedPUUID: v.string() }),
  response: v.array(LeagueV4LeagueEntryDTOSchema),
})

export const getLolLeagueV4EntriesQueueTierDivisionHandler = defineHandler({
  param: v.object({
    division: v.picklist(['I', 'II', 'III', 'IV']),
    tier: v.picklist(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
    queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(LeagueV4LeagueEntryDTOSchema),
})

export const getLolLeagueV4GrandmasterleaguesByQueueQueueHandler = defineHandler({
  param: v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
  response: LeagueV4LeagueListDTOSchema,
})

export const getLolLeagueV4MasterleaguesByQueueQueueHandler = defineHandler({
  param: v.object({ queue: v.picklist(['RANKED_SOLO_5x5', 'RANKED_FLEX_SR', 'RANKED_FLEX_TT']) }),
  response: LeagueV4LeagueListDTOSchema,
})

export const getLolChallengesV1ChallengesConfigHandler = defineHandler({
  response: v.array(LolChallengesV1ChallengeConfigInfoDtoSchema),
})

export const getLolChallengesV1ChallengesPercentilesHandler = defineHandler({
  response: v.record(v.string(), v.record(v.string(), v.number())),
})

export const getLolChallengesV1ChallengesChallengeIdConfigHandler = defineHandler({
  param: v.object({
    challengeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: LolChallengesV1ChallengeConfigInfoDtoSchema,
})

export const getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelHandler = defineHandler(
  {
    param: v.object({
      level: v.picklist([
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
      challengeId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    response: v.array(LolChallengesV1ApexPlayerInfoDtoSchema),
  },
)

export const getLolChallengesV1ChallengesChallengeIdPercentilesHandler = defineHandler({
  param: v.object({
    challengeId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.record(v.string(), v.number()),
})

export const getLolChallengesV1PlayerDataPuuidHandler = defineHandler({
  param: v.object({ puuid: v.string() }),
  response: LolChallengesV1PlayerInfoDtoSchema,
})

export const getLolRsoMatchV1MatchesIdsHandler = defineHandler({
  query: v.partial(
    v.object({
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      type: v.picklist(['ranked', 'normal', 'tourney', 'tutorial']),
      queue: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      startTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const getLolRsoMatchV1MatchesMatchIdHandler = defineHandler({
  param: v.object({ matchId: v.string() }),
  response: MatchV5MatchDtoSchema,
})

export const getLolRsoMatchV1MatchesMatchIdTimelineHandler = defineHandler({
  param: v.object({ matchId: v.string() }),
  response: MatchV5TimelineDtoSchema,
})

export const getLolStatusV4PlatformDataHandler = defineHandler({
  response: LolStatusV4PlatformDataDtoSchema,
})

export const getLolMatchV5MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: v.object({ puuid: v.string() }),
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      queue: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      type: v.picklist(['ranked', 'normal', 'tourney', 'tutorial']),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const getLolMatchV5MatchesReplaysHandler = defineHandler({
  response: MatchV5ReplayDTOSchema,
})

export const getLolMatchV5MatchesMatchIdHandler = defineHandler({
  param: v.object({ matchId: v.string() }),
  response: MatchV5MatchDtoSchema,
})

export const getLolMatchV5MatchesMatchIdTimelineHandler = defineHandler({
  param: v.object({ matchId: v.string() }),
  response: MatchV5TimelineDtoSchema,
})

export const getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: v.object({ encryptedPUUID: v.string() }),
  response: SpectatorTftV5CurrentGameInfoSchema,
})

export const getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDHandler = defineHandler({
  param: v.object({ encryptedPUUID: v.string() }),
  response: SpectatorV5CurrentGameInfoSchema,
})

export const getLolSummonerV4SummonersByPuuidEncryptedPUUIDHandler = defineHandler({
  param: v.object({ encryptedPUUID: v.string() }),
  response: SummonerV4SummonerDTOSchema,
})

export const getLolSummonerV4SummonersMeHandler = defineHandler({
  response: SummonerV4SummonerDTOSchema,
})

export const postLolTournamentStubV5CodesHandler = defineHandler({
  query: v.object({
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    tournamentId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: TournamentStubV5TournamentCodeParametersV5Schema,
  response: v.array(v.string()),
})

export const getLolTournamentStubV5CodesTournamentCodeHandler = defineHandler({
  param: v.object({ tournamentCode: v.string() }),
  response: TournamentStubV5TournamentCodeV5DTOSchema,
})

export const getLolTournamentStubV5LobbyEventsByCodeTournamentCodeHandler = defineHandler({
  param: v.object({ tournamentCode: v.string() }),
  response: TournamentStubV5LobbyEventV5DTOWrapperSchema,
})

export const postLolTournamentStubV5ProvidersHandler = defineHandler({
  json: TournamentStubV5ProviderRegistrationParametersV5Schema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postLolTournamentStubV5TournamentsHandler = defineHandler({
  json: TournamentStubV5TournamentRegistrationParametersV5Schema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postLolTournamentV5CodesHandler = defineHandler({
  query: v.object({
    tournamentId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  json: TournamentV5TournamentCodeParametersV5Schema,
  response: v.array(v.string()),
})

export const getLolTournamentV5CodesTournamentCodeHandler = defineHandler({
  param: v.object({ tournamentCode: v.string() }),
  response: TournamentV5TournamentCodeV5DTOSchema,
})

export const putLolTournamentV5CodesTournamentCodeHandler = defineHandler({
  param: v.object({ tournamentCode: v.string() }),
  json: TournamentV5TournamentCodeUpdateParametersV5Schema,
})

export const getLolTournamentV5GamesByCodeTournamentCodeHandler = defineHandler({
  param: v.object({ tournamentCode: v.string() }),
  response: v.array(TournamentV5TournamentGamesV5Schema),
})

export const getLolTournamentV5LobbyEventsByCodeTournamentCodeHandler = defineHandler({
  param: v.object({ tournamentCode: v.string() }),
  response: TournamentV5LobbyEventV5DTOWrapperSchema,
})

export const postLolTournamentV5ProvidersHandler = defineHandler({
  json: TournamentV5ProviderRegistrationParametersV5Schema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postLolTournamentV5TournamentsHandler = defineHandler({
  json: TournamentV5TournamentRegistrationParametersV5Schema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getLorDeckV1DecksMeHandler = defineHandler({
  response: v.array(LorDeckV1DeckDtoSchema),
})

export const postLorDeckV1DecksMeHandler = defineHandler({
  json: LorDeckV1NewDeckDtoSchema,
  response: v.string(),
})

export const getLorInventoryV1CardsMeHandler = defineHandler({
  response: v.array(LorInventoryV1CardDtoSchema),
})

export const getLorMatchV1MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: v.object({ puuid: v.string() }),
  response: v.array(v.string()),
})

export const getLorMatchV1MatchesMatchIdHandler = defineHandler({
  param: v.object({ matchId: v.string() }),
  response: LorMatchV1MatchDtoSchema,
})

export const getLorRankedV1LeaderboardsHandler = defineHandler({
  response: LorRankedV1LeaderboardDtoSchema,
})

export const getLorStatusV1PlatformDataHandler = defineHandler({
  response: LorStatusV1PlatformDataDtoSchema,
})

export const getRiftboundContentV1ContentsHandler = defineHandler({
  query: v.partial(v.object({ locale: v.string() })),
  response: RiftboundContentV1RiftboundContentDTOSchema,
})

export const getTftLeagueV1ByPuuidPuuidHandler = defineHandler({
  param: v.object({ puuid: v.string() }),
  response: v.array(TftLeagueV1LeagueEntryDTOSchema),
})

export const getTftLeagueV1ChallengerHandler = defineHandler({
  query: v.partial(v.object({ queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']) })),
  response: TftLeagueV1LeagueListDTOSchema,
})

export const getTftLeagueV1EntriesTierDivisionHandler = defineHandler({
  param: v.object({
    tier: v.picklist(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
    division: v.picklist(['I', 'II', 'III', 'IV']),
  }),
  query: v.partial(
    v.object({
      queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(TftLeagueV1LeagueEntryDTOSchema),
})

export const getTftLeagueV1GrandmasterHandler = defineHandler({
  query: v.partial(v.object({ queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']) })),
  response: TftLeagueV1LeagueListDTOSchema,
})

export const getTftLeagueV1MasterHandler = defineHandler({
  query: v.partial(v.object({ queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']) })),
  response: TftLeagueV1LeagueListDTOSchema,
})

export const getTftLeagueV1RatedLaddersQueueTopHandler = defineHandler({
  param: v.object({ queue: v.literal('RANKED_TFT_TURBO') }),
  response: v.array(TftLeagueV1TopRatedLadderEntryDtoSchema),
})

export const getTftMatchV1MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: v.object({ puuid: v.string() }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      startTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const getTftMatchV1MatchesMatchIdHandler = defineHandler({
  param: v.object({ matchId: v.string() }),
  response: TftMatchV1MatchDtoSchema,
})

export const getTftStatusV1PlatformDataHandler = defineHandler({
  response: TftStatusV1PlatformDataDtoSchema,
})

export const getTftSummonerV1SummonersByPuuidEncryptedPUUIDHandler = defineHandler({
  param: v.object({ encryptedPUUID: v.string() }),
  response: TftSummonerV1SummonerDTOSchema,
})

export const getTftSummonerV1SummonersMeHandler = defineHandler({
  response: TftSummonerV1SummonerDTOSchema,
})

export const getValMatchConsoleV1MatchesMatchIdHandler = defineHandler({
  param: v.object({ matchId: v.string() }),
  response: ValConsoleMatchV1MatchDtoSchema,
})

export const getValMatchConsoleV1MatchlistsByPuuidPuuidHandler = defineHandler({
  param: v.object({ puuid: v.string() }),
  query: v.object({ platformType: v.picklist(['playstation', 'xbox']) }),
  response: ValConsoleMatchV1MatchlistDtoSchema,
})

export const getValMatchConsoleV1RecentMatchesByQueueQueueHandler = defineHandler({
  param: v.object({
    queue: v.picklist([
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
  param: v.object({ actId: v.string() }),
  query: v.object({
    platformType: v.picklist(['playstation', 'xbox']),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ValConsoleRankedV1LeaderboardDtoSchema,
})

export const getValContentV1ContentsHandler = defineHandler({
  query: v.partial(v.object({ locale: v.string() })),
  response: ValContentV1ContentDtoSchema,
})

export const getValMatchV1MatchesMatchIdHandler = defineHandler({
  param: v.object({ matchId: v.string() }),
  response: ValMatchV1MatchDtoSchema,
})

export const getValMatchV1MatchlistsByPuuidPuuidHandler = defineHandler({
  param: v.object({ puuid: v.string() }),
  response: ValMatchV1MatchlistDtoSchema,
})

export const getValMatchV1RecentMatchesByQueueQueueHandler = defineHandler({
  param: v.object({
    queue: v.picklist([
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
  param: v.object({ actId: v.string() }),
  query: v.partial(
    v.object({
      size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ValRankedV1LeaderboardDtoSchema,
})

export const getValStatusV1PlatformDataHandler = defineHandler({
  response: ValStatusV1PlatformDataDtoSchema,
})

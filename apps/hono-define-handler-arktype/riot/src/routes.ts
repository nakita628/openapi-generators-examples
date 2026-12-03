import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({
  'status?': type({ 'status_code?': 'number.integer', 'message?': 'string' }),
})

export type Error = typeof ErrorSchema.infer

export const AccountV1AccountDtoSchema = type({
  puuid: type('string').describe('Encrypted PUUID. Exact length of 78 characters.'),
  'gameName?': type('string').describe(
    "This field may be excluded from the response if the account doesn't have a gameName.",
  ),
  'tagLine?': type('string').describe(
    "This field may be excluded from the response if the account doesn't have a tagLine.",
  ),
})

export type AccountV1AccountDto = typeof AccountV1AccountDtoSchema.infer

export const AccountV1AccountRegionDTOSchema = type({
  puuid: type('string').describe(
    'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
  ),
  game: type('string').describe('Game to lookup active region'),
  region: type('string').describe('Player active region'),
}).describe('Account region')

export type AccountV1AccountRegionDTO = typeof AccountV1AccountRegionDTOSchema.infer

export const AccountV1ActiveShardDtoSchema = type({
  puuid: 'string',
  game: 'string',
  activeShard: 'string',
})

export type AccountV1ActiveShardDto = typeof AccountV1ActiveShardDtoSchema.infer

export const ChampionMasteryV4RewardConfigDtoSchema = type({
  rewardValue: type('string').describe('Reward value'),
  rewardType: type('string').describe('Reward type'),
  maximumReward: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximun reward',
  ),
}).describe('This object contains required reward config information.')

export type ChampionMasteryV4RewardConfigDto = typeof ChampionMasteryV4RewardConfigDtoSchema.infer

export const ChampionMasteryV4NextSeasonMilestonesDtoSchema = type({
  requireGradeCounts: type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  rewardMarks: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Reward marks.',
  ),
  bonus: type('boolean').describe('Bonus.'),
  'rewardConfig?': ChampionMasteryV4RewardConfigDtoSchema.describe('Reward configuration.'),
  totalGamesRequires: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('This object contains required next season milestone information.')

export type ChampionMasteryV4NextSeasonMilestonesDto =
  typeof ChampionMasteryV4NextSeasonMilestonesDtoSchema.infer

export const ChampionMasteryV4ChampionMasteryDtoSchema = type({
  puuid: type('string').describe(
    'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
  ),
  championPointsUntilNextLevel: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion.',
    ),
  'chestGranted?': type('boolean').describe(
    'Is chest granted for this champion or not in current season.',
  ),
  championId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Champion ID for this entry.'),
  lastPlayTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Last time this champion was played by this player - in Unix milliseconds time format.',
    ),
  championLevel: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Champion level for specified player and champion combination.',
  ),
  championPoints: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of champion points for this player and champion combination - they are used to determine championLevel.',
  ),
  championPointsSinceLastLevel: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of points earned since current level has been achieved.'),
  markRequiredForNextLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  championSeasonMilestone: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  nextSeasonMilestone: ChampionMasteryV4NextSeasonMilestonesDtoSchema,
  tokensEarned: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0.',
  ),
  'milestoneGrades?': 'string[]',
}).describe(
  'This object contains single Champion Mastery information for player and champion combination.',
)

export type ChampionMasteryV4ChampionMasteryDto =
  typeof ChampionMasteryV4ChampionMasteryDtoSchema.infer

export const ChampionV3ChampionInfoSchema = type({
  newplayer: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  sr: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
})

export type ChampionV3ChampionInfo = typeof ChampionV3ChampionInfoSchema.infer

export const ChampionV3ArraySchema = type({}).describe('UNKNOWN TYPE.')

export type ChampionV3Array = typeof ChampionV3ArraySchema.infer

export const ClashV1PlayerDtoSchema = type({
  puuid: 'string',
  'teamId?': 'string',
  position: type(
    "'UNSELECTED' | 'FILL' | 'TOP' | 'JUNGLE' | 'MIDDLE' | 'BOTTOM' | 'UTILITY'",
  ).describe('(Legal values:  UNSELECTED,  FILL,  TOP,  JUNGLE,  MIDDLE,  BOTTOM,  UTILITY)'),
  role: type("'CAPTAIN' | 'MEMBER'").describe('(Legal values:  CAPTAIN,  MEMBER)'),
})

export type ClashV1PlayerDto = typeof ClashV1PlayerDtoSchema.infer

export const ClashV1TeamDtoSchema = type({
  id: 'string',
  tournamentId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string',
  iconId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  tier: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  captain: type('string').describe('Summoner ID of the team captain.'),
  abbreviation: 'string',
  players: type(ClashV1PlayerDtoSchema).array().describe('Team members.'),
})

export type ClashV1TeamDto = typeof ClashV1TeamDtoSchema.infer

export const ClashV1TournamentPhaseDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  registrationTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  startTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  cancelled: 'boolean',
})

export type ClashV1TournamentPhaseDto = typeof ClashV1TournamentPhaseDtoSchema.infer

export const ClashV1TournamentDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  themeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  nameKey: 'string',
  nameKeySecondary: 'string',
  schedule: type(ClashV1TournamentPhaseDtoSchema).array().describe('Tournament phase.'),
})

export type ClashV1TournamentDto = typeof ClashV1TournamentDtoSchema.infer

export const LeagueExpV4MiniSeriesDTOSchema = type({
  losses: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  progress: 'string',
  target: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wins: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type LeagueExpV4MiniSeriesDTO = typeof LeagueExpV4MiniSeriesDTOSchema.infer

export const LeagueExpV4LeagueEntryDTOSchema = type({
  'leagueId?': 'string',
  'summonerId?': type('string').describe("Player's summonerId (Encrypted)"),
  puuid: type('string').describe("Player's encrypted puuid."),
  queueType: 'string',
  tier: 'string',
  rank: type('string').describe("The player's division within a tier."),
  leaguePoints: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Winning team on Summoners Rift. First placement in Teamfight Tactics.',
  ),
  losses: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Losing team on Summoners Rift. Second through eighth placement in Teamfight Tactics.',
  ),
  hotStreak: 'boolean',
  veteran: 'boolean',
  freshBlood: 'boolean',
  inactive: 'boolean',
  'miniSeries?': LeagueExpV4MiniSeriesDTOSchema,
})

export type LeagueExpV4LeagueEntryDTO = typeof LeagueExpV4LeagueEntryDTOSchema.infer

export const LeagueV4MiniSeriesDTOSchema = type({
  losses: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  progress: 'string',
  target: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wins: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type LeagueV4MiniSeriesDTO = typeof LeagueV4MiniSeriesDTOSchema.infer

export const LeagueV4LeagueItemDTOSchema = type({
  freshBlood: 'boolean',
  wins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Winning team on Summoners Rift.',
  ),
  'miniSeries?': LeagueV4MiniSeriesDTOSchema,
  inactive: 'boolean',
  veteran: 'boolean',
  hotStreak: 'boolean',
  rank: 'string',
  leaguePoints: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  losses: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Losing team on Summoners Rift.',
  ),
  puuid: type('string').describe("Player's encrypted puuid."),
  'summonerId?': type('string').describe(
    'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
  ),
})

export type LeagueV4LeagueItemDTO = typeof LeagueV4LeagueItemDTOSchema.infer

export const LeagueV4LeagueListDTOSchema = type({
  'leagueId?': 'string',
  entries: type(LeagueV4LeagueItemDTOSchema).array(),
  tier: 'string',
  'name?': 'string',
  'queue?': 'string',
})

export type LeagueV4LeagueListDTO = typeof LeagueV4LeagueListDTOSchema.infer

export const LeagueV4LeagueEntryDTOSchema = type({
  'leagueId?': 'string',
  puuid: type('string').describe("Player's encrypted puuid."),
  queueType: 'string',
  'tier?': 'string',
  'rank?': type('string').describe("The player's division within a tier."),
  leaguePoints: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Winning team on Summoners Rift.',
  ),
  losses: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Losing team on Summoners Rift.',
  ),
  hotStreak: 'boolean',
  veteran: 'boolean',
  freshBlood: 'boolean',
  inactive: 'boolean',
  'miniSeries?': LeagueV4MiniSeriesDTOSchema,
  'summonerId?': type('string').describe(
    'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
  ),
})

export type LeagueV4LeagueEntryDTO = typeof LeagueV4LeagueEntryDTOSchema.infer

export const LolChallengesV1ChallengeConfigInfoDtoSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  localizedNames: type({ '[string]': type({ '[string]': 'string' }) }),
  state: type("'DISABLED' | 'HIDDEN' | 'ENABLED' | 'ARCHIVED'").describe(
    'DISABLED - not visible and not calculated, HIDDEN - not visible, but calculated, ENABLED - visible and calculated, ARCHIVED - visible, but not calculated',
  ),
  'tracking?': type("'LIFETIME' | 'SEASON'").describe(
    'LIFETIME - stats are incremented without reset, SEASON - stats are accumulated by season and reset at the beginning of new season',
  ),
  'startTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'endTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  leaderboard: 'boolean',
  thresholds: type({ '[string]': 'number' }),
})

export type LolChallengesV1ChallengeConfigInfoDto =
  typeof LolChallengesV1ChallengeConfigInfoDtoSchema.infer

export const LolChallengesV1StateSchema = type({}).describe(
  'DISABLED - not visible and not calculated,\nHIDDEN - not visible, but calculated,\nENABLED - visible and calculated,\nARCHIVED - visible, but not calculated',
)

export type LolChallengesV1State = typeof LolChallengesV1StateSchema.infer

export const LolChallengesV1TrackingSchema = type({}).describe(
  'LIFETIME - stats are incremented without reset,\nSEASON - stats are accumulated by season and reset at the beginning of new season',
)

export type LolChallengesV1Tracking = typeof LolChallengesV1TrackingSchema.infer

export const LolChallengesV1ApexPlayerInfoDtoSchema = type({
  puuid: 'string',
  value: 'number',
  position: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type LolChallengesV1ApexPlayerInfoDto = typeof LolChallengesV1ApexPlayerInfoDtoSchema.infer

export const LolChallengesV1LevelSchema = type({}).describe(
  '0 NONE,\n1 IRON,\n2 BRONZE,\n3 SILVER,\n4 GOLD,\n5 PLATINUM,\n6 DIAMOND,\n7 MASTER,\n8 GRANDMASTER,\n9 CHALLENGER',
)

export type LolChallengesV1Level = typeof LolChallengesV1LevelSchema.infer

export const LolChallengesV1ChallengeInfoDtoSchema = type({
  percentile: 'number',
  'playersInLevel?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'achievedTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  value: 'number',
  challengeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  level: type(
    "'NONE' | 'IRON' | 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND' | 'MASTER' | 'GRANDMASTER' | 'CHALLENGER' | 'HIGHEST_NOT_LEADERBOARD_ONLY' | 'HIGHEST' | 'LOWEST'",
  ).describe(
    '(Legal values:  NONE,  IRON,  BRONZE,  SILVER,  GOLD,  PLATINUM,  DIAMOND,  MASTER,  GRANDMASTER,  CHALLENGER,  HIGHEST_NOT_LEADERBOARD_ONLY,  HIGHEST,  LOWEST)',
  ),
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type LolChallengesV1ChallengeInfoDto = typeof LolChallengesV1ChallengeInfoDtoSchema.infer

export const LolChallengesV1PlayerClientPreferencesDtoSchema = type({
  'bannerAccent?': 'string',
  'title?': 'string',
  'challengeIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'crestBorder?': 'string',
  'prestigeCrestBorderLevel?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type LolChallengesV1PlayerClientPreferencesDto =
  typeof LolChallengesV1PlayerClientPreferencesDtoSchema.infer

export const LolChallengesV1ChallengePointDtoSchema = type({
  level: 'string',
  current: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  max: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'percentile?': 'number',
  'position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type LolChallengesV1ChallengePointDto = typeof LolChallengesV1ChallengePointDtoSchema.infer

export const LolChallengesV1PlayerInfoDtoSchema = type({
  challenges: type(LolChallengesV1ChallengeInfoDtoSchema).array(),
  preferences: LolChallengesV1PlayerClientPreferencesDtoSchema,
  totalPoints: LolChallengesV1ChallengePointDtoSchema,
  categoryPoints: type({ '[string]': LolChallengesV1ChallengePointDtoSchema }),
})

export type LolChallengesV1PlayerInfoDto = typeof LolChallengesV1PlayerInfoDtoSchema.infer

export const LolRsoMatchV1MatchDtoSchema = type({}).describe('UNKNOWN TYPE.')

export type LolRsoMatchV1MatchDto = typeof LolRsoMatchV1MatchDtoSchema.infer

export const LolRsoMatchV1TimelineDtoSchema = type({}).describe('UNKNOWN TYPE.')

export type LolRsoMatchV1TimelineDto = typeof LolRsoMatchV1TimelineDtoSchema.infer

export const LolStatusV4ContentDtoSchema = type({ locale: 'string', content: 'string' })

export type LolStatusV4ContentDto = typeof LolStatusV4ContentDtoSchema.infer

export const LolStatusV4UpdateDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  author: 'string',
  publish: 'boolean',
  publish_locations: type("'riotclient' | 'riotstatus' | 'game'")
    .array()
    .describe('(Legal values: riotclient, riotstatus, game)'),
  translations: type(LolStatusV4ContentDtoSchema).array(),
  created_at: 'string',
  updated_at: 'string',
})

export type LolStatusV4UpdateDto = typeof LolStatusV4UpdateDtoSchema.infer

export const LolStatusV4StatusDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maintenance_status?': type("'scheduled' | 'in_progress' | 'complete'").describe(
    '(Legal values:  scheduled,  in_progress,  complete)',
  ),
  'incident_severity?': type("'info' | 'warning' | 'critical'").describe(
    '(Legal values:  info,  warning,  critical)',
  ),
  titles: type(LolStatusV4ContentDtoSchema).array(),
  updates: type(LolStatusV4UpdateDtoSchema).array(),
  created_at: 'string',
  'archive_at?': 'string',
  'updated_at?': 'string',
  platforms: type("'windows' | 'macos' | 'android' | 'ios' | 'ps4' | 'xbone' | 'switch'")
    .array()
    .describe('(Legal values: windows, macos, android, ios, ps4, xbone, switch)'),
})

export type LolStatusV4StatusDto = typeof LolStatusV4StatusDtoSchema.infer

export const LolStatusV4PlatformDataDtoSchema = type({
  id: 'string',
  name: 'string',
  locales: 'string[]',
  maintenances: type(LolStatusV4StatusDtoSchema).array(),
  incidents: type(LolStatusV4StatusDtoSchema).array(),
})

export type LolStatusV4PlatformDataDto = typeof LolStatusV4PlatformDataDtoSchema.infer

export const LorDeckV1DeckDtoSchema = type({ id: 'string', name: 'string', code: 'string' })

export type LorDeckV1DeckDto = typeof LorDeckV1DeckDtoSchema.infer

export const LorDeckV1NewDeckDtoSchema = type({ name: 'string', code: 'string' })

export type LorDeckV1NewDeckDto = typeof LorDeckV1NewDeckDtoSchema.infer

export const LorInventoryV1CardDtoSchema = type({ code: 'string', count: 'string' })

export type LorInventoryV1CardDto = typeof LorInventoryV1CardDtoSchema.infer

export const LorMatchV1MetadataDtoSchema = type({
  data_version: type('string').describe('Match data version.'),
  match_id: type('string').describe('Match id.'),
  participants: type('string[]').describe('A list of participant PUUIDs.'),
})

export type LorMatchV1MetadataDto = typeof LorMatchV1MetadataDtoSchema.infer

export const LorMatchV1PlayerDtoSchema = type({
  puuid: 'string',
  deck_id: 'string',
  deck_code: type('string').describe(
    'Code for the deck played. Refer to LOR documentation for details on deck codes.',
  ),
  factions: 'string[]',
  game_outcome: 'string',
  order_of_play: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order in which the players took turns.',
  ),
})

export type LorMatchV1PlayerDto = typeof LorMatchV1PlayerDtoSchema.infer

export const LorMatchV1InfoDtoSchema = type({
  game_mode: type("'Constructed' | 'Expeditions' | 'Tutorial'").describe(
    '(Legal values:  Constructed,  Expeditions,  Tutorial)',
  ),
  game_type: type(
    "'Ranked' | 'Normal' | 'AI' | 'Tutorial' | 'VanillaTrial' | 'Singleton' | 'StandardGauntlet'",
  ).describe(
    '(Legal values:  Ranked,  Normal,  AI,  Tutorial,  VanillaTrial,  Singleton,  StandardGauntlet)',
  ),
  game_start_time_utc: 'string',
  game_version: 'string',
  game_format: type("'standard' | 'eternal'").describe('(Legal values:  standard,  eternal)'),
  players: type(LorMatchV1PlayerDtoSchema).array(),
  total_turn_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total turns taken by both players.',
  ),
})

export type LorMatchV1InfoDto = typeof LorMatchV1InfoDtoSchema.infer

export const LorMatchV1MatchDtoSchema = type({
  metadata: LorMatchV1MetadataDtoSchema.describe('Match metadata.'),
  info: LorMatchV1InfoDtoSchema.describe('Match info.'),
})

export type LorMatchV1MatchDto = typeof LorMatchV1MatchDtoSchema.infer

export const LorRankedV1PlayerDtoSchema = type({
  name: 'string',
  rank: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lp: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'League points.',
  ),
})

export type LorRankedV1PlayerDto = typeof LorRankedV1PlayerDtoSchema.infer

export const LorRankedV1LeaderboardDtoSchema = type({
  players: type(LorRankedV1PlayerDtoSchema).array().describe('A list of players in Master tier.'),
})

export type LorRankedV1LeaderboardDto = typeof LorRankedV1LeaderboardDtoSchema.infer

export const LorStatusV1ContentDtoSchema = type({ locale: 'string', content: 'string' })

export type LorStatusV1ContentDto = typeof LorStatusV1ContentDtoSchema.infer

export const LorStatusV1UpdateDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  author: 'string',
  publish: 'boolean',
  publish_locations: type("'riotclient' | 'riotstatus' | 'game'")
    .array()
    .describe('(Legal values: riotclient, riotstatus, game)'),
  translations: type(LorStatusV1ContentDtoSchema).array(),
  created_at: 'string',
  updated_at: 'string',
})

export type LorStatusV1UpdateDto = typeof LorStatusV1UpdateDtoSchema.infer

export const LorStatusV1StatusDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  maintenance_status: type("'scheduled' | 'in_progress' | 'complete'").describe(
    '(Legal values:  scheduled,  in_progress,  complete)',
  ),
  incident_severity: type("'info' | 'warning' | 'critical'").describe(
    '(Legal values:  info,  warning,  critical)',
  ),
  titles: type(LorStatusV1ContentDtoSchema).array(),
  updates: type(LorStatusV1UpdateDtoSchema).array(),
  created_at: 'string',
  archive_at: 'string',
  updated_at: 'string',
  platforms: type("'windows' | 'macos' | 'android' | 'ios' | 'ps4' | 'xbone' | 'switch'")
    .array()
    .describe('(Legal values: windows, macos, android, ios, ps4, xbone, switch)'),
})

export type LorStatusV1StatusDto = typeof LorStatusV1StatusDtoSchema.infer

export const LorStatusV1PlatformDataDtoSchema = type({
  id: 'string',
  name: 'string',
  locales: 'string[]',
  maintenances: type(LorStatusV1StatusDtoSchema).array(),
  incidents: type(LorStatusV1StatusDtoSchema).array(),
})

export type LorStatusV1PlatformDataDto = typeof LorStatusV1PlatformDataDtoSchema.infer

export const MatchV5ReplayDTOSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total of replay files',
  ),
  matchFileURLs: 'string[]',
})

export type MatchV5ReplayDTO = typeof MatchV5ReplayDTOSchema.infer

export const MatchV5MetadataDtoSchema = type({
  dataVersion: type('string').describe('Match data version.'),
  matchId: type('string').describe('Match id.'),
  participants: type('string[]').describe('A list of participant PUUIDs.'),
})

export type MatchV5MetadataDto = typeof MatchV5MetadataDtoSchema.infer

export const MatchV5ChallengesDtoSchema = type({
  '12AssistStreakCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'baronBuffGoldAdvantageOverThreshold?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'controlWardTimeCoverageInRiverOrEnemyHalf?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'earliestBaron?': 'number',
  'earliestDragonTakedown?': 'number',
  'earliestElderDragon?': 'number',
  'earlyLaningPhaseGoldExpAdvantage?': 'number',
  'fasterSupportQuestCompletion?': '0 | 1',
  'fastestLegendary?': 'number',
  'hadAfkTeammate?': '0 | 1',
  'highestChampionDamage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'highestCrowdControlScore?': '0 | 1',
  'highestWardKills?': '0 | 1',
  'junglerKillsEarlyJungle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killsOnLanersEarlyJungleAsJungler?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'laningPhaseGoldExpAdvantage?': '0 | 1',
  'legendaryCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxCsAdvantageOnLaneOpponent?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'maxLevelLeadLaneOpponent?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mostWardsDestroyedOneSweeper?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mythicItemUsed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'playedChampSelectPosition?': '0 | 1',
  'soloTurretsLategame?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'takedownsFirst25Minutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'teleportTakedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'thirdInhibitorDestroyedTime?': 'number',
  'threeWardsOneSweeperCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'visionScoreAdvantageLaneOpponent?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'InfernalScalePickup?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fistBumpParticipation?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'voidMonsterKill?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'abilityUses?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'acesBefore15Minutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'alliedJungleMonsterKills?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'baronTakedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'blastConeOppositeOpponentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bountyGold?': 'number',
  'buffsStolen?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'completeSupportQuestInTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'controlWardsPlaced?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'damagePerMinute?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'damageTakenOnTeamPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'dancedWithRiftHerald?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deathsByEnemyChamps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'dodgeSkillShotsSmallWindow?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'doubleAces?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'dragonTakedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'legendaryItemUsed?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).array(),
  'effectiveHealAndShielding?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'elderDragonKillsWithOpposingSoul?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'elderDragonMultikills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enemyChampionImmobilizations?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enemyJungleMonsterKills?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'epicMonsterKillsNearEnemyJungler?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'epicMonsterKillsWithin30SecondsOfSpawn?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'epicMonsterSteals?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'epicMonsterStolenWithoutSmite?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'firstTurretKilled?': 'number',
  'firstTurretKilledTime?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'flawlessAces?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fullTeamTakedown?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'gameLength?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'getTakedownsInAllLanesEarlyJungleAsLaner?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'goldPerMinute?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'hadOpenNexus?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'immobilizeAndKillWithAlly?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'initialBuffCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'initialCrabCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'jungleCsBefore10Minutes?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'junglerTakedownsNearDamagedEpicMonster?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'kda?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'killAfterHiddenWithAlly?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killedChampTookFullTeamDamageSurvived?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killingSprees?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killParticipation?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'killsNearEnemyTurret?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killsOnOtherLanesEarlyJungleAsLaner?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killsOnRecentlyHealedByAramPack?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killsUnderOwnTurret?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killsWithHelpFromEpicMonster?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'knockEnemyIntoTeamAndKill?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'kTurretsDestroyedBeforePlatesFall?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'landSkillShotsEarlyGame?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'laneMinionsFirst10Minutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lostAnInhibitor?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxKillDeficit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mejaisFullStackInTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'moreEnemyJungleThanOpponent?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'multiKillOneSpell?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
  ),
  'multikills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'multikillsAfterAggressiveFlash?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'multiTurretRiftHeraldCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'outerTurretExecutesBefore10Minutes?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'outnumberedKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'outnumberedNexusKill?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'perfectDragonSoulsTaken?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'perfectGame?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pickKillWithAlly?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'poroExplosions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'quickCleanse?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'quickFirstTurret?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'quickSoloKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'riftHeraldTakedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'saveAllyFromDeath?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'scuttleCrabKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'shortestTimeToAceFromFirstTakedown?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'skillshotsDodged?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'skillshotsHit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'snowballsHit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'soloBaronKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SWARM_DefeatAatrox?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SWARM_DefeatBriar?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SWARM_DefeatMiniBosses?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SWARM_EvolveWeapon?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SWARM_Have3Passives?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SWARM_KillEnemy?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SWARM_PickupGold?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'SWARM_ReachLevel50?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SWARM_Survive15Min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SWARM_WinWith5EvolvedWeapons?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'soloKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stealthWardsPlaced?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'survivedSingleDigitHpCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'survivedThreeImmobilizesInFight?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'takedownOnFirstTurret?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'takedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'takedownsAfterGainingLevelAdvantage?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'takedownsBeforeJungleMinionSpawn?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'takedownsFirstXMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'takedownsInAlcove?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'takedownsInEnemyFountain?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'teamBaronKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'teamDamagePercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'teamElderDragonKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'teamRiftHeraldKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tookLargeDamageSurvived?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'turretPlatesTaken?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'turretsTakenWithRiftHerald?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Any player who damages a tower that is destroyed within 30 seconds of a Rift Herald charge will receive credit. A player who does not damage the tower will not receive credit.',
  ),
  'turretTakedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'twentyMinionsIn3SecondsCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'twoWardsOneSweeperCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'unseenRecalls?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'visionScorePerMinute?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'wardsGuarded?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wardTakedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wardTakedownsBefore20M?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'HealFromMapSources?': 'number',
}).describe('Challenges DTO')

export type MatchV5ChallengesDto = typeof MatchV5ChallengesDtoSchema.infer

export const MatchV5MissionsDtoSchema = type({
  'playerScore0?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore1?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore2?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore3?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore4?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore5?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore6?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore7?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore8?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore9?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore10?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore11?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).describe('Missions DTO')

export type MatchV5MissionsDto = typeof MatchV5MissionsDtoSchema.infer

export const MatchV5PerkStatsDtoSchema = type({
  defense: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  flex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  offense: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5PerkStatsDto = typeof MatchV5PerkStatsDtoSchema.infer

export const MatchV5PerkStyleSelectionDtoSchema = type({
  perk: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  var1: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  var2: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  var3: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5PerkStyleSelectionDto = typeof MatchV5PerkStyleSelectionDtoSchema.infer

export const MatchV5PerkStyleDtoSchema = type({
  description: 'string',
  selections: type(MatchV5PerkStyleSelectionDtoSchema).array(),
  style: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5PerkStyleDto = typeof MatchV5PerkStyleDtoSchema.infer

export const MatchV5PerksDtoSchema = type({
  statPerks: MatchV5PerkStatsDtoSchema,
  styles: type(MatchV5PerkStyleDtoSchema).array(),
})

export type MatchV5PerksDto = typeof MatchV5PerksDtoSchema.infer

export const MatchV5ParticipantPlayerBehaviorDtoSchema = type({
  'PlayerBehavior_IsHeroInCombat?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5ParticipantPlayerBehaviorDto =
  typeof MatchV5ParticipantPlayerBehaviorDtoSchema.infer

export const MatchV5ParticipantDtoSchema = type({
  'allInPings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Yellow crossed swords',
  ),
  'assistMePings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Green flag',
  ),
  assists: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  baronKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bountyLevel?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  champExperience: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  champLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  championId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Prior to patch 11.4, on Feb 18th, 2021, this field returned invalid championIds. We recommend determining the champion based on the championName field for matches played prior to patch 11.4.',
  ),
  championName: 'string',
  'commandPings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Blue generic ping (ALT+click)',
  ),
  championTransform: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "This field is currently only utilized for Kayn's transformations. (Legal values: 0 - None, 1 - Slayer, 2 - Assassin)",
  ),
  consumablesPurchased: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'challenges?': MatchV5ChallengesDtoSchema,
  'damageDealtToBuildings?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  damageDealtToObjectives: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  damageDealtToTurrets: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  damageSelfMitigated: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deaths: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  detectorWardsPlaced: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  doubleKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  dragonKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'eligibleForProgression?': 'boolean',
  'enemyMissingPings?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Yellow questionmark'),
  'enemyVisionPings?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Red eyeball'),
  firstBloodAssist: 'boolean',
  firstBloodKill: 'boolean',
  firstTowerAssist: 'boolean',
  firstTowerKill: 'boolean',
  gameEndedInEarlySurrender: type('boolean').describe(
    "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
  ),
  gameEndedInSurrender: 'boolean',
  'holdPings?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'getBackPings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Yellow circle with horizontal line',
  ),
  goldEarned: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  goldSpent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  individualPosition: type('string').describe(
    'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
  ),
  inhibitorKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'inhibitorTakedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'inhibitorsLost?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  item0: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  item1: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  item2: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  item3: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  item4: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  item5: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  item6: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  itemsPurchased: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  killingSprees: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  kills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lane: 'string',
  largestCriticalStrike: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  largestKillingSpree: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  largestMultiKill: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  longestTimeSpentLiving: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  magicDamageDealt: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  magicDamageDealtToChampions: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  magicDamageTaken: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'missions?': MatchV5MissionsDtoSchema,
  neutralMinionsKilled: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'neutralMinionsKilled = mNeutralMinionsKilled, which is incremented on kills of kPet and kJungleMonster',
  ),
  'needVisionPings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Green ward',
  ),
  nexusKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'nexusTakedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'nexusLost?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  objectivesStolen: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  objectivesStolenAssists: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'onMyWayPings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Blue arrow pointing at ground',
  ),
  participantId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'playerScore0?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore1?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore2?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore3?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore4?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore5?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore6?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore7?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore8?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore9?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore10?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'playerScore11?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  pentaKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  perks: MatchV5PerksDtoSchema,
  physicalDamageDealt: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  physicalDamageDealtToChampions: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  physicalDamageTaken: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'placement?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'playerAugment1?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'playerAugment2?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'playerAugment3?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'playerAugment4?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'playerSubteamId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pushPings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Green minion',
  ),
  profileIcon: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  puuid: 'string',
  quadraKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'riotIdGameName?': 'string',
  'riotIdTagline?': 'string',
  role: 'string',
  sightWardsBoughtInGame: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  spell1Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  spell2Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  spell3Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  spell4Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'subteamPlacement?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  summoner1Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  summoner1Id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  summoner2Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  summoner2Id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  summonerId: 'string',
  summonerLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  summonerName: 'string',
  teamEarlySurrendered: 'boolean',
  teamId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  teamPosition: type('string').describe(
    'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
  ),
  timeCCingOthers: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  timePlayed: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalAllyJungleMinionsKilled?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalDamageDealt: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalDamageDealtToChampions: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalDamageShieldedOnTeammates: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalDamageTaken: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalEnemyJungleMinionsKilled?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalHeal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHeal is incremented by the amount of health received. This includes healing enemies, jungle monsters, yourself, etc',
  ),
  totalHealsOnTeammates: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHealsOnTeammates is incremented by the amount of health received.  This is post modified, so if you heal someone missing 5 health for 100 you will get +5 totalHealsOnTeammates',
  ),
  totalMinionsKilled: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'totalMillionsKilled = mMinionsKilled, which is only incremented on kills of kTeamMinion, kMeleeLaneMinion, kSuperLaneMinion, kRangedLaneMinion and kSiegeLaneMinion',
  ),
  totalTimeCCDealt: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalTimeSpentDead: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalUnitsHealed: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  tripleKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  trueDamageDealt: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  trueDamageDealtToChampions: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  trueDamageTaken: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  turretKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'turretTakedowns?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'turretsLost?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  unrealKills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  visionScore: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'visionClearedPings?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  visionWardsBoughtInGame: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wardsKilled: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wardsPlaced: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  win: 'boolean',
  'baitPings?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'dangerPings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'https://github.com/RiotGames/developer-relations/issues/870',
  ),
  'basicPings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'https://github.com/RiotGames/developer-relations/issues/814',
  ),
  'playerAugment5?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'playerAugment6?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'riotIdName?': type('string').describe(
    'Deprecated, use `riotIdGameName`. This field name was briefly used instead of `riotIdGameName`, prior to patch 14.5.',
  ),
  'retreatPings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'https://github.com/RiotGames/developer-relations/issues/814',
  ),
  'championSkinId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'damageDealtToEpicMonsters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'roleBoundItem?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerBehavior?': MatchV5ParticipantPlayerBehaviorDtoSchema.describe(
    'https://github.com/RiotGames/developer-relations/issues/754#issuecomment-3940157820',
  ),
  'causedGameEndFromIGNBSurrender?': 'boolean',
  'gameEndedInIGNBSurrender?': 'boolean',
  'positionAssignedByMatchmaking?': 'string',
  'selectedRolePreferences?': 'string',
  'teamIGNBSurrendered?': 'boolean',
  'wasPremadeWithIGNBGameEndCauser?': 'boolean',
  'wasPremadeWithSevereTransgressor?': 'boolean',
  'wasSevereTransgressor?': 'boolean',
})

export type MatchV5ParticipantDto = typeof MatchV5ParticipantDtoSchema.infer

export const MatchV5BanDtoSchema = type({
  championId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  pickTurn: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5BanDto = typeof MatchV5BanDtoSchema.infer

export const MatchV5ObjectiveDtoSchema = type({
  first: 'boolean',
  kills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5ObjectiveDto = typeof MatchV5ObjectiveDtoSchema.infer

export const MatchV5ObjectivesDtoSchema = type({
  baron: MatchV5ObjectiveDtoSchema,
  champion: MatchV5ObjectiveDtoSchema,
  dragon: MatchV5ObjectiveDtoSchema,
  'horde?': MatchV5ObjectiveDtoSchema,
  inhibitor: MatchV5ObjectiveDtoSchema,
  riftHerald: MatchV5ObjectiveDtoSchema,
  tower: MatchV5ObjectiveDtoSchema,
  'atakhan?': MatchV5ObjectiveDtoSchema,
})

export type MatchV5ObjectivesDto = typeof MatchV5ObjectivesDtoSchema.infer

export const MatchV5FeatDtoSchema = type({
  'featState?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5FeatDto = typeof MatchV5FeatDtoSchema.infer

export const MatchV5FeatsDtoSchema = type({
  'EPIC_MONSTER_KILL?': MatchV5FeatDtoSchema,
  'FIRST_BLOOD?': MatchV5FeatDtoSchema,
  'FIRST_TURRET?': MatchV5FeatDtoSchema,
})

export type MatchV5FeatsDto = typeof MatchV5FeatsDtoSchema.infer

export const MatchV5TeamDtoSchema = type({
  bans: type(MatchV5BanDtoSchema).array(),
  objectives: MatchV5ObjectivesDtoSchema,
  teamId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  win: 'boolean',
  'feats?': MatchV5FeatsDtoSchema,
})

export type MatchV5TeamDto = typeof MatchV5TeamDtoSchema.infer

export const MatchV5InfoDtoSchema = type({
  'endOfGameResult?': type('string').describe(
    'Refer to indicate if the game ended in termination.',
  ),
  gameCreation: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unix timestamp for when the game is created on the game server (i.e., the loading screen).',
    ),
  gameDuration: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Prior to patch 11.20, this field returns the game length in milliseconds calculated from gameEndTimestamp - gameStartTimestamp. Post patch 11.20, this field returns the max timePlayed of any participant in the game in seconds, which makes the behavior of this field consistent with that of match-v4. The best way to handling the change in this field is to treat the value as milliseconds if the gameEndTimestamp field isn't in the response and to treat the value as seconds if gameEndTimestamp is in the response.",
    ),
  'gameEndTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unix timestamp for when match ends on the game server. This timestamp can occasionally be significantly longer than when the match "ends". The most reliable way of determining the timestamp for the end of the match would be to add the max time played of any participant to the gameStartTimestamp. This field was added to match-v5 in patch 11.20 on Oct 5th, 2021.',
    ),
  gameId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  gameMode: type('string').describe('Refer to the Game Constants documentation.'),
  gameName: 'string',
  gameStartTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp for when match starts on the game server.'),
  gameType: 'string',
  gameVersion: type('string').describe(
    'The first two parts can be used to determine the patch a game was played on.',
  ),
  mapId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Refer to the Game Constants documentation.',
  ),
  participants: type(MatchV5ParticipantDtoSchema).array(),
  platformId: type('string').describe('Platform where the match was played.'),
  queueId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Refer to the Game Constants documentation.',
  ),
  teams: type(MatchV5TeamDtoSchema).array(),
  'tournamentCode?': type('string').describe(
    'Tournament code used to generate the match. This field was added to match-v5 in patch 11.13 on June 23rd, 2021.',
  ),
  'gameModeMutators?': 'string[]',
})

export type MatchV5InfoDto = typeof MatchV5InfoDtoSchema.infer

export const MatchV5MatchDtoSchema = type({
  metadata: MatchV5MetadataDtoSchema.describe('Match metadata.'),
  info: MatchV5InfoDtoSchema.describe('Match info.'),
})

export type MatchV5MatchDto = typeof MatchV5MatchDtoSchema.infer

export const MatchV5MetadataTimeLineDtoSchema = type({
  dataVersion: type('string').describe('Match data version.'),
  matchId: type('string').describe('Match id.'),
  participants: type('string[]').describe('A list of participant PUUIDs.'),
})

export type MatchV5MetadataTimeLineDto = typeof MatchV5MetadataTimeLineDtoSchema.infer

export const MatchV5ParticipantTimeLineDtoSchema = type({
  participantId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  puuid: 'string',
})

export type MatchV5ParticipantTimeLineDto = typeof MatchV5ParticipantTimeLineDtoSchema.infer

export const MatchV5PositionDtoSchema = type({
  x: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  y: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5PositionDto = typeof MatchV5PositionDtoSchema.infer

export const MatchV5MatchTimelineVictimDamageSchema = type({
  basic: 'boolean',
  magicDamage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string',
  participantId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  physicalDamage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  spellName: 'string',
  spellSlot: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  trueDamage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  type: 'string',
})

export type MatchV5MatchTimelineVictimDamage = typeof MatchV5MatchTimelineVictimDamageSchema.infer

export const MatchV5EventsTimeLineDtoSchema = type({
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'realTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: 'string',
  'itemId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'participantId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'levelUpType?': 'string',
  'skillSlot?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'creatorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wardType?': 'string',
  'level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'assistingParticipantIds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).array(),
  'bounty?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killStreakLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'position?': MatchV5PositionDtoSchema,
  'victimDamageDealt?': type(MatchV5MatchTimelineVictimDamageSchema).array(),
  'victimDamageReceived?': type(MatchV5MatchTimelineVictimDamageSchema).array(),
  'victimId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killType?': 'string',
  'laneType?': 'string',
  'teamId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'multiKillLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'killerTeamId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monsterType?': 'string',
  'monsterSubType?': 'string',
  'buildingType?': 'string',
  'towerType?': 'string',
  'afterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'beforeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'goldGain?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'gameId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'winningTeam?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'transformType?': 'string',
  'name?': 'string',
  'shutdownBounty?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'actualStartTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'featType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'featValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'victimTeamfightDamageDealt?': type(MatchV5MatchTimelineVictimDamageSchema).array(),
  'victimTeamfightDamageReceived?': type(MatchV5MatchTimelineVictimDamageSchema).array(),
})

export type MatchV5EventsTimeLineDto = typeof MatchV5EventsTimeLineDtoSchema.infer

export const MatchV5ChampionStatsDtoSchema = type({
  'abilityHaste?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  abilityPower: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  armor: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  armorPen: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  armorPenPercent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  attackDamage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  attackSpeed: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  bonusArmorPenPercent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  bonusMagicPenPercent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ccReduction: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  cooldownReduction: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  health: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  healthMax: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  healthRegen: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lifesteal: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  magicPen: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  magicPenPercent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  magicResist: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  movementSpeed: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'omnivamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'physicalVamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  power: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  powerMax: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  powerRegen: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  spellVamp: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5ChampionStatsDto = typeof MatchV5ChampionStatsDtoSchema.infer

export const MatchV5DamageStatsDtoSchema = type({
  magicDamageDone: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  magicDamageDoneToChampions: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  magicDamageTaken: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  physicalDamageDone: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  physicalDamageDoneToChampions: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  physicalDamageTaken: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalDamageDone: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalDamageDoneToChampions: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalDamageTaken: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  trueDamageDone: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  trueDamageDoneToChampions: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  trueDamageTaken: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5DamageStatsDto = typeof MatchV5DamageStatsDtoSchema.infer

export const MatchV5ParticipantFrameDtoSchema = type({
  championStats: MatchV5ChampionStatsDtoSchema,
  currentGold: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  damageStats: MatchV5DamageStatsDtoSchema,
  goldPerSecond: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  jungleMinionsKilled: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  level: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minionsKilled: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  participantId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  position: MatchV5PositionDtoSchema,
  timeEnemySpentControlled: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalGold: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  xp: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5ParticipantFrameDto = typeof MatchV5ParticipantFrameDtoSchema.infer

export const MatchV5FramesTimeLineDtoSchema = type({
  events: type(MatchV5EventsTimeLineDtoSchema).array(),
  'participantFrames?': type({ '[string]': MatchV5ParticipantFrameDtoSchema }),
  timestamp: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MatchV5FramesTimeLineDto = typeof MatchV5FramesTimeLineDtoSchema.infer

export const MatchV5InfoTimeLineDtoSchema = type({
  'endOfGameResult?': type('string').describe(
    'Refer to indicate if the game ended in termination.',
  ),
  frameInterval: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'gameId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'participants?': type(MatchV5ParticipantTimeLineDtoSchema).array(),
  frames: type(MatchV5FramesTimeLineDtoSchema).array(),
})

export type MatchV5InfoTimeLineDto = typeof MatchV5InfoTimeLineDtoSchema.infer

export const MatchV5TimelineDtoSchema = type({
  metadata: MatchV5MetadataTimeLineDtoSchema.describe('Match metadata.'),
  info: MatchV5InfoTimeLineDtoSchema.describe('Match info.'),
})

export type MatchV5TimelineDto = typeof MatchV5TimelineDtoSchema.infer

export const MatchV5ParticipantFramesDtoSchema = type({
  '1-9': MatchV5ParticipantFrameDtoSchema.describe('Key value mapping for each participant'),
})

export type MatchV5ParticipantFramesDto = typeof MatchV5ParticipantFramesDtoSchema.infer

export const RiftboundContentV1CardStatsDTOSchema = type({
  energy: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  might: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  cost: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  power: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RiftboundContentV1CardStatsDTO = typeof RiftboundContentV1CardStatsDTOSchema.infer

export const RiftboundContentV1CardArtDTOSchema = type({
  thumbnailURL: 'string',
  fullURL: 'string',
  artist: 'string',
})

export type RiftboundContentV1CardArtDTO = typeof RiftboundContentV1CardArtDTOSchema.infer

export const RiftboundContentV1CardDTOSchema = type({
  id: type('string').describe('Card ID'),
  collectorNumber: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  set: 'string',
  name: type('string').describe('Card Name'),
  description: 'string',
  type: type('string').describe('Card Type'),
  rarity: 'string',
  faction: 'string',
  stats: RiftboundContentV1CardStatsDTOSchema,
  art: RiftboundContentV1CardArtDTOSchema,
  flavorText: 'string',
  tags: 'string[]',
  subtitle: 'string',
  effect: type('string').describe('Optional field'),
})

export type RiftboundContentV1CardDTO = typeof RiftboundContentV1CardDTOSchema.infer

export const RiftboundContentV1SetDTOSchema = type({
  id: type('string').describe('Set ID'),
  name: type('string').describe('Set Name'),
  cards: type(RiftboundContentV1CardDTOSchema).array(),
})

export type RiftboundContentV1SetDTO = typeof RiftboundContentV1SetDTOSchema.infer

export const RiftboundContentV1RiftboundContentDTOSchema = type({
  game: type('string').describe('Game Name'),
  version: type('string').describe('Content version'),
  lastUpdated: type('string').describe('ISO Timestamp of content last update'),
  sets: type(RiftboundContentV1SetDTOSchema).array(),
})

export type RiftboundContentV1RiftboundContentDTO =
  typeof RiftboundContentV1RiftboundContentDTOSchema.infer

export const SpectatorTftV5BannedChampionSchema = type({
  pickTurn: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The turn during which the champion was banned',
  ),
  championId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the banned champion'),
  teamId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the team that banned the champion'),
})

export type SpectatorTftV5BannedChampion = typeof SpectatorTftV5BannedChampionSchema.infer

export const SpectatorTftV5ObserverSchema = type({
  encryptionKey: type('string').describe(
    'Key used to decrypt the spectator grid game data for playback',
  ),
})

export type SpectatorTftV5Observer = typeof SpectatorTftV5ObserverSchema.infer

export const SpectatorTftV5PerksSchema = type({
  perkIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('IDs of the perks/runes assigned.'),
  perkStyle: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Primary runes path'),
  perkSubStyle: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Secondary runes path'),
})

export type SpectatorTftV5Perks = typeof SpectatorTftV5PerksSchema.infer

export const SpectatorTftV5GameCustomizationObjectSchema = type({
  category: type('string').describe('Category identifier for Game Customization'),
  content: type('string').describe('Game Customization content'),
})

export type SpectatorTftV5GameCustomizationObject =
  typeof SpectatorTftV5GameCustomizationObjectSchema.infer

export const SpectatorTftV5CurrentGameParticipantSchema = type({
  championId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the champion played by this participant'),
  'perks?': SpectatorTftV5PerksSchema.describe('Perks/Runes Reforged Information'),
  profileIconId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the profile icon used by this participant'),
  teamId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The team ID of this participant, indicating the participant's team"),
  'puuid?': type('string').describe(
    'The encrypted puuid of this participant. null when the player is anonym.',
  ),
  spell1Id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the first summoner spell used by this participant'),
  spell2Id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the second summoner spell used by this participant'),
  gameCustomizationObjects: type(SpectatorTftV5GameCustomizationObjectSchema)
    .array()
    .describe('List of Game Customizations'),
  'riotId?': 'string',
})

export type SpectatorTftV5CurrentGameParticipant =
  typeof SpectatorTftV5CurrentGameParticipantSchema.infer

export const SpectatorTftV5CurrentGameInfoSchema = type({
  gameId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the game'),
  gameType: type('string').describe('The game type'),
  gameStartTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The game start time represented in epoch milliseconds'),
  mapId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the map'),
  gameLength: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of time in seconds that has passed since the game started'),
  platformId: type('string').describe('The ID of the platform on which the game is being played'),
  gameMode: type('string').describe('The game mode'),
  bannedChampions: type(SpectatorTftV5BannedChampionSchema)
    .array()
    .describe('Banned champion information'),
  'gameQueueConfigId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The queue type (queue types are documented on the Game Constants page)'),
  observers: SpectatorTftV5ObserverSchema.describe('The observer information'),
  participants: type(SpectatorTftV5CurrentGameParticipantSchema)
    .array()
    .describe('The participant information'),
})

export type SpectatorTftV5CurrentGameInfo = typeof SpectatorTftV5CurrentGameInfoSchema.infer

export const SpectatorV5BannedChampionSchema = type({
  pickTurn: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The turn during which the champion was banned',
  ),
  championId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the banned champion'),
  teamId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the team that banned the champion'),
})

export type SpectatorV5BannedChampion = typeof SpectatorV5BannedChampionSchema.infer

export const SpectatorV5ObserverSchema = type({
  encryptionKey: type('string').describe(
    'Key used to decrypt the spectator grid game data for playback',
  ),
})

export type SpectatorV5Observer = typeof SpectatorV5ObserverSchema.infer

export const SpectatorV5PerksSchema = type({
  perkIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('IDs of the perks/runes assigned.'),
  perkStyle: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Primary runes path'),
  perkSubStyle: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Secondary runes path'),
})

export type SpectatorV5Perks = typeof SpectatorV5PerksSchema.infer

export const SpectatorV5GameCustomizationObjectSchema = type({
  category: type('string').describe('Category identifier for Game Customization'),
  content: type('string').describe('Game Customization content'),
})

export type SpectatorV5GameCustomizationObject =
  typeof SpectatorV5GameCustomizationObjectSchema.infer

export const SpectatorV5CurrentGameParticipantSchema = type({
  championId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the champion played by this participant'),
  'perks?': SpectatorV5PerksSchema.describe('Perks/Runes Reforged Information'),
  profileIconId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the profile icon used by this participant'),
  bot: type('boolean').describe('Flag indicating whether or not this participant is a bot'),
  teamId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The team ID of this participant, indicating the participant's team"),
  'puuid?': type('string').describe(
    'The encrypted puuid of this participant. null when the player is anonym.',
  ),
  spell1Id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the first summoner spell used by this participant'),
  spell2Id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the second summoner spell used by this participant'),
  gameCustomizationObjects: type(SpectatorV5GameCustomizationObjectSchema)
    .array()
    .describe('List of Game Customizations'),
  'riotId?': 'string',
})

export type SpectatorV5CurrentGameParticipant = typeof SpectatorV5CurrentGameParticipantSchema.infer

export const SpectatorV5CurrentGameInfoSchema = type({
  gameId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the game'),
  gameType: type('string').describe('The game type'),
  gameStartTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The game start time represented in epoch milliseconds'),
  mapId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the map'),
  gameLength: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of time in seconds that has passed since the game started'),
  platformId: type('string').describe('The ID of the platform on which the game is being played'),
  gameMode: type('string').describe('The game mode'),
  bannedChampions: type(SpectatorV5BannedChampionSchema)
    .array()
    .describe('Banned champion information'),
  'gameQueueConfigId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The queue type (queue types are documented on the Game Constants page)'),
  observers: SpectatorV5ObserverSchema.describe('The observer information'),
  participants: type(SpectatorV5CurrentGameParticipantSchema)
    .array()
    .describe('The participant information'),
})

export type SpectatorV5CurrentGameInfo = typeof SpectatorV5CurrentGameInfoSchema.infer

export const SummonerV4SummonerDTOSchema = type({
  profileIconId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the summoner icon associated with the summoner.',
  ),
  revisionDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
    ),
  puuid: type('string').describe('Encrypted PUUID. Exact length of 78 characters.'),
  summonerLevel: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Summoner level associated with the summoner.'),
  'id?': type('string').describe(
    'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
  ),
}).describe('represents a summoner')

export type SummonerV4SummonerDTO = typeof SummonerV4SummonerDTOSchema.infer

export const TftLeagueV1MiniSeriesDTOSchema = type({
  losses: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  progress: 'string',
  target: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wins: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TftLeagueV1MiniSeriesDTO = typeof TftLeagueV1MiniSeriesDTOSchema.infer

export const TftLeagueV1LeagueEntryDTOSchema = type({
  'puuid?': type('string').describe(
    'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
  ),
  'leagueId?': type('string').describe('Not included for the RANKED_TFT_TURBO queueType.'),
  queueType: 'string',
  'ratedTier?': type("'ORANGE' | 'PURPLE' | 'BLUE' | 'GREEN' | 'GRAY'").describe(
    'Only included for the RANKED_TFT_TURBO queueType.\n             (Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)',
  ),
  'ratedRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Only included for the RANKED_TFT_TURBO queueType.',
  ),
  'tier?': type('string').describe('Not included for the RANKED_TFT_TURBO queueType.'),
  'rank?': type('string').describe(
    "The player's division within a tier. Not included for the RANKED_TFT_TURBO queueType.",
  ),
  'leaguePoints?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Not included for the RANKED_TFT_TURBO queueType.',
  ),
  wins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'First placement.',
  ),
  losses: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Second through eighth placement.',
  ),
  'hotStreak?': type('boolean').describe('Not included for the RANKED_TFT_TURBO queueType.'),
  'veteran?': type('boolean').describe('Not included for the RANKED_TFT_TURBO queueType.'),
  'freshBlood?': type('boolean').describe('Not included for the RANKED_TFT_TURBO queueType.'),
  'inactive?': type('boolean').describe('Not included for the RANKED_TFT_TURBO queueType.'),
  'miniSeries?': TftLeagueV1MiniSeriesDTOSchema.describe(
    'Not included for the RANKED_TFT_TURBO queueType.',
  ),
})

export type TftLeagueV1LeagueEntryDTO = typeof TftLeagueV1LeagueEntryDTOSchema.infer

export const TftLeagueV1LeagueItemDTOSchema = type({
  freshBlood: 'boolean',
  wins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'First placement.',
  ),
  'miniSeries?': TftLeagueV1MiniSeriesDTOSchema,
  inactive: 'boolean',
  veteran: 'boolean',
  hotStreak: 'boolean',
  rank: 'string',
  leaguePoints: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  losses: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Second through eighth placement.',
  ),
  puuid: type('string').describe("Player's encrypted puuid."),
})

export type TftLeagueV1LeagueItemDTO = typeof TftLeagueV1LeagueItemDTOSchema.infer

export const TftLeagueV1LeagueListDTOSchema = type({
  'leagueId?': 'string',
  entries: type(TftLeagueV1LeagueItemDTOSchema).array(),
  tier: 'string',
  'name?': 'string',
  'queue?': 'string',
})

export type TftLeagueV1LeagueListDTO = typeof TftLeagueV1LeagueListDTOSchema.infer

export const TftLeagueV1TopRatedLadderEntryDtoSchema = type({
  puuid: type('string').describe("Player's encrypted puuid."),
  ratedTier: type("'ORANGE' | 'PURPLE' | 'BLUE' | 'GREEN' | 'GRAY'").describe(
    '(Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)',
  ),
  ratedRating: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wins: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'First placement.',
  ),
  previousUpdateLadderPosition: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TftLeagueV1TopRatedLadderEntryDto = typeof TftLeagueV1TopRatedLadderEntryDtoSchema.infer

export const TftMatchV1MetadataDtoSchema = type({
  data_version: type('string').describe('Match data version.'),
  match_id: type('string').describe('Match id.'),
  participants: type('string[]').describe('A list of participant PUUIDs.'),
})

export type TftMatchV1MetadataDto = typeof TftMatchV1MetadataDtoSchema.infer

export const TftMatchV1CompanionDtoSchema = type({
  content_ID: 'string',
  item_ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  skin_ID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  species: 'string',
})

export type TftMatchV1CompanionDto = typeof TftMatchV1CompanionDtoSchema.infer

export const TftMatchV1TraitDtoSchema = type({
  name: type('string').describe('Trait name.'),
  num_units: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of units with this trait.',
  ),
  'style?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Current style for this trait. (0 = No style, 1 = Bronze, 2 = Silver, 3 = Gold, 4 = Chromatic)',
  ),
  tier_current: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Current active tier for the trait.',
  ),
  'tier_total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total tiers for the trait.',
  ),
})

export type TftMatchV1TraitDto = typeof TftMatchV1TraitDtoSchema.infer

export const TftMatchV1UnitDtoSchema = type({
  'items?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      "A list of the unit's items. Please refer to the Teamfight Tactics documentation for item ids.",
    ),
  character_id: type('string').describe(
    'This field was introduced in patch 9.22 with data_version 2.',
  ),
  'itemNames?': 'string[]',
  'chosen?': type('string').describe(
    'If a unit is chosen as part of the Fates set mechanic, the chosen trait will be indicated by this field. Otherwise this field is excluded from the response.',
  ),
  name: type('string').describe('Unit name. This field is often left blank.'),
  rarity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Unit rarity. This doesn't equate to the unit cost.",
  ),
  tier: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Unit tier.'),
})

export type TftMatchV1UnitDto = typeof TftMatchV1UnitDtoSchema.infer

export const TftMatchV1ParticipantMissionsDtoSchema = type({
  'Assists?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DamageDealt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DamageDealtToObjectives?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DamageDealtToTurrets?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DamageTaken?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DoubleKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'GoldEarned?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'GoldSpent?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'InhibitorsDestroyed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Kills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'LargestKillingSpree?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'LargestMultiKill?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MagicDamageDealt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MagicDamageDealtToChampions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'NeutralMinionsKilledTeamJungle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PhysicalDamageDealt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PhysicalDamageTaken?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore0?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore1?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore2?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore3?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore4?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore5?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore6?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore9?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore10?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PlayerScore11?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'QuadraKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Spell1Casts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Spell2Casts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Spell3Casts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Spell4Casts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SummonerSpell1Casts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TimeCCOthers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TotalMinionsKilled?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TrueDamageDealtToChampions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UnrealKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'VisionScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'WardsKilled?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Deaths?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'KillingSprees?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MagicDamageTaken?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PentaKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PhysicalDamageDealtToChampions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TotalDamageDealtToChampions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TripleKills?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TrueDamageDealt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TrueDamageTaken?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TftMatchV1ParticipantMissionsDto = typeof TftMatchV1ParticipantMissionsDtoSchema.infer

export const TftMatchV1ParticipantDtoSchema = type({
  companion: TftMatchV1CompanionDtoSchema.describe("Participant's companion."),
  gold_left: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Gold left after participant was eliminated.',
  ),
  last_round: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The round the participant was eliminated in. Note: If the player was eliminated in stage 2-1 their last_round would be 5.',
  ),
  level: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Participant Little Legend level. Note: This is not the number of active units.',
  ),
  placement: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Participant placement upon elimination.',
  ),
  players_eliminated: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of players the participant eliminated.',
  ),
  puuid: 'string',
  'riotIdGameName?': 'string',
  'riotIdTagline?': 'string',
  time_eliminated: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of seconds before the participant was eliminated.'),
  total_damage_to_players: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Damage the participant dealt to other players.'),
  traits: type(TftMatchV1TraitDtoSchema)
    .array()
    .describe("A complete list of traits for the participant's active units."),
  units: type(TftMatchV1UnitDtoSchema)
    .array()
    .describe('A list of active units for the participant.'),
  'win?': 'boolean',
  'augments?': 'string[]',
  'partner_group_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'missions?': TftMatchV1ParticipantMissionsDtoSchema,
  'skill_tree?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  'pve_score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pve_wonrun?': 'boolean',
})

export type TftMatchV1ParticipantDto = typeof TftMatchV1ParticipantDtoSchema.infer

export const TftMatchV1InfoDtoSchema = type({
  'endOfGameResult?': 'string',
  'gameCreation?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'gameId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  game_datetime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp.'),
  game_length: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Game length in seconds.'),
  game_version: type('string').describe('Game client version.'),
  'game_variation?': type('string').describe(
    'Deprecated. Game variation key. Game variations documented in TFT static data.',
  ),
  'mapId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  participants: type(TftMatchV1ParticipantDtoSchema).array(),
  queue_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Please refer to the League of Legends documentation.',
  ),
  'queueId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Please refer to the League of Legends documentation.',
  ),
  'tft_game_type?': 'string',
  'tft_set_core_name?': 'string',
  tft_set_number: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Teamfight Tactics set number.',
  ),
})

export type TftMatchV1InfoDto = typeof TftMatchV1InfoDtoSchema.infer

export const TftMatchV1MatchDtoSchema = type({
  metadata: TftMatchV1MetadataDtoSchema.describe('Match metadata.'),
  info: TftMatchV1InfoDtoSchema.describe('Match info.'),
})

export type TftMatchV1MatchDto = typeof TftMatchV1MatchDtoSchema.infer

export const TftStatusV1ContentDtoSchema = type({ locale: 'string', content: 'string' })

export type TftStatusV1ContentDto = typeof TftStatusV1ContentDtoSchema.infer

export const TftStatusV1UpdateDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  author: 'string',
  publish: 'boolean',
  publish_locations: type("'riotclient' | 'riotstatus' | 'game'")
    .array()
    .describe('(Legal values: riotclient, riotstatus, game)'),
  translations: type(TftStatusV1ContentDtoSchema).array(),
  created_at: 'string',
  updated_at: 'string',
})

export type TftStatusV1UpdateDto = typeof TftStatusV1UpdateDtoSchema.infer

export const TftStatusV1StatusDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  maintenance_status: type("'scheduled' | 'in_progress' | 'complete'").describe(
    '(Legal values:  scheduled,  in_progress,  complete)',
  ),
  incident_severity: type("'info' | 'warning' | 'critical'").describe(
    '(Legal values:  info,  warning,  critical)',
  ),
  titles: type(TftStatusV1ContentDtoSchema).array(),
  updates: type(TftStatusV1UpdateDtoSchema).array(),
  created_at: 'string',
  archive_at: 'string',
  updated_at: 'string',
  platforms: type("'windows' | 'macos' | 'android' | 'ios' | 'ps4' | 'xbone' | 'switch'")
    .array()
    .describe('(Legal values: windows, macos, android, ios, ps4, xbone, switch)'),
})

export type TftStatusV1StatusDto = typeof TftStatusV1StatusDtoSchema.infer

export const TftStatusV1PlatformDataDtoSchema = type({
  id: 'string',
  name: 'string',
  locales: 'string[]',
  maintenances: type(TftStatusV1StatusDtoSchema).array(),
  incidents: type(TftStatusV1StatusDtoSchema).array(),
})

export type TftStatusV1PlatformDataDto = typeof TftStatusV1PlatformDataDtoSchema.infer

export const TftSummonerV1SummonerDTOSchema = type({
  puuid: type('string').describe('Encrypted PUUID. Exact length of 78 characters.'),
  profileIconId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the summoner icon associated with the summoner.',
  ),
  revisionDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
    ),
  summonerLevel: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Summoner level associated with the summoner.'),
  'id?': type('string').describe(
    'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
  ),
}).describe('represents a summoner')

export type TftSummonerV1SummonerDTO = typeof TftSummonerV1SummonerDTOSchema.infer

export const TournamentStubV5TournamentCodeParametersV5Schema = type({
  'allowedParticipants?': type('string[]').describe(
    'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
  ),
  'metadata?': type('string').describe(
    'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
  ),
  teamSize: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5',
  ).describe('The team size of the game. Valid values are 1-5.'),
  pickType: type("'BLIND_PICK' | 'DRAFT_MODE' | 'ALL_RANDOM' | 'TOURNAMENT_DRAFT'").describe(
    'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
  ),
  mapType: type("'SUMMONERS_RIFT' | 'HOWLING_ABYSS' | 'LEAGUE_CLASSIC'").describe(
    'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
  ),
  spectatorType: type("'NONE' | 'LOBBYONLY' | 'ALL'").describe(
    'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
  ),
  enoughPlayers: type('boolean').describe(
    'Checks if allowed participants are enough to make full teams.',
  ),
})

export type TournamentStubV5TournamentCodeParametersV5 =
  typeof TournamentStubV5TournamentCodeParametersV5Schema.infer

export const TournamentStubV5TournamentCodeV5DTOSchema = type({
  code: type('string').describe('The tournament code.'),
  lobbyName: type('string').describe('The lobby name for the tournament code game.'),
  metaData: type('string').describe('The metadata for tournament code.'),
  password: type('string').describe('The password for the tournament code game.'),
  teamSize: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The team size for the tournament code game.',
  ),
  providerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The provider's ID.",
  ),
  pickType: type('string').describe('The pick mode for tournament code game.'),
  tournamentId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The tournament's ID.",
  ),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The tournament code's ID.",
  ),
  region: type(
    "'BR' | 'EUNE' | 'EUW' | 'JP' | 'LAN' | 'LAS' | 'NA' | 'OCE' | 'PBE' | 'RU' | 'TR' | 'KR'",
  ).describe(
    "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)",
  ),
  map: type('string').describe('The game map for the tournament code game'),
  participants: type('string[]').describe('The puuids of the participants (Encrypted)'),
})

export type TournamentStubV5TournamentCodeV5DTO =
  typeof TournamentStubV5TournamentCodeV5DTOSchema.infer

export const TournamentStubV5LobbyEventV5DTOSchema = type({
  timestamp: type('string').describe('Timestamp from the event'),
  eventType: type('string').describe('The type of event that was triggered'),
  puuid: type('string').describe('The puuid that triggered the event (Encrypted)'),
})

export type TournamentStubV5LobbyEventV5DTO = typeof TournamentStubV5LobbyEventV5DTOSchema.infer

export const TournamentStubV5LobbyEventV5DTOWrapperSchema = type({
  eventList: type(TournamentStubV5LobbyEventV5DTOSchema).array(),
})

export type TournamentStubV5LobbyEventV5DTOWrapper =
  typeof TournamentStubV5LobbyEventV5DTOWrapperSchema.infer

export const TournamentStubV5ProviderRegistrationParametersV5Schema = type({
  region: type(
    "'BR' | 'EUNE' | 'EUW' | 'JP' | 'LAN' | 'LAS' | 'NA' | 'OCE' | 'PBE' | 'RU' | 'TR' | 'KR'",
  ).describe(
    'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)',
  ),
  url: type('string').describe(
    "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
  ),
})

export type TournamentStubV5ProviderRegistrationParametersV5 =
  typeof TournamentStubV5ProviderRegistrationParametersV5Schema.infer

export const TournamentStubV5TournamentRegistrationParametersV5Schema = type({
  providerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The provider ID to specify the regional registered provider data to associate this tournament.',
  ),
  'name?': type('string').describe('The optional name of the tournament.'),
})

export type TournamentStubV5TournamentRegistrationParametersV5 =
  typeof TournamentStubV5TournamentRegistrationParametersV5Schema.infer

export const TournamentV5TournamentCodeParametersV5Schema = type({
  'allowedParticipants?': type('string[]').describe(
    'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
  ),
  'metadata?': type('string').describe(
    'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
  ),
  teamSize: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5',
  ).describe('The team size of the game. Valid values are 1-5.'),
  pickType: type("'BLIND_PICK' | 'DRAFT_MODE' | 'ALL_RANDOM' | 'TOURNAMENT_DRAFT'").describe(
    'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
  ),
  mapType: type("'SUMMONERS_RIFT' | 'HOWLING_ABYSS' | 'LEAGUE_CLASSIC'").describe(
    'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
  ),
  spectatorType: type("'NONE' | 'LOBBYONLY' | 'ALL'").describe(
    'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
  ),
  enoughPlayers: type('boolean').describe(
    'Checks if allowed participants are enough to make full teams.',
  ),
})

export type TournamentV5TournamentCodeParametersV5 =
  typeof TournamentV5TournamentCodeParametersV5Schema.infer

export const TournamentV5TournamentCodeV5DTOSchema = type({
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The tournament code's ID.",
  ),
  providerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The provider's ID.",
  ),
  tournamentId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The tournament's ID.",
  ),
  code: type('string').describe('The tournament code.'),
  region: type
    .enumerated(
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
    )
    .describe(
      "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)",
    ),
  map: type('string').describe('The game map for the tournament code game'),
  teamSize: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The team size for the tournament code game.',
  ),
  spectators: type('string').describe('The spectator mode for the tournament code game.'),
  pickType: type('string').describe('The pick mode for tournament code game.'),
  lobbyName: type('string').describe('The lobby name for the tournament code game.'),
  password: type('string').describe('The password for the tournament code game.'),
  metaData: type('string').describe('The metadata for tournament code.'),
  participants: type('string[]').describe('The puuids of the participants (Encrypted)'),
})

export type TournamentV5TournamentCodeV5DTO = typeof TournamentV5TournamentCodeV5DTOSchema.infer

export const TournamentV5TournamentCodeUpdateParametersV5Schema = type({
  'allowedParticipants?': type('string[]').describe(
    'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
  ),
  pickType: type("'BLIND_PICK' | 'DRAFT_MODE' | 'ALL_RANDOM' | 'TOURNAMENT_DRAFT'").describe(
    'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
  ),
  mapType: type("'SUMMONERS_RIFT' | 'HOWLING_ABYSS'").describe(
    'The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)',
  ),
  spectatorType: type("'NONE' | 'LOBBYONLY' | 'ALL'").describe(
    'The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
  ),
})

export type TournamentV5TournamentCodeUpdateParametersV5 =
  typeof TournamentV5TournamentCodeUpdateParametersV5Schema.infer

export const TournamentV5TournamentTeamV5Schema = type({
  puuid: type('string').describe('Player Unique UUID (Encrypted)'),
})

export type TournamentV5TournamentTeamV5 = typeof TournamentV5TournamentTeamV5Schema.infer

export const TournamentV5TournamentGamesV5Schema = type({
  startTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  winningTeam: type(TournamentV5TournamentTeamV5Schema).array(),
  losingTeam: type(TournamentV5TournamentTeamV5Schema).array(),
  shortCode: type('string').describe('Tournament Code'),
  'metaData?': type('string').describe('Metadata for the TournamentCode'),
  gameId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  gameName: 'string',
  gameType: 'string',
  gameMap: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Game Map ID',
  ),
  gameMode: 'string',
  region: type('string').describe('Region of the game'),
})

export type TournamentV5TournamentGamesV5 = typeof TournamentV5TournamentGamesV5Schema.infer

export const TournamentV5LobbyEventV5DTOSchema = type({
  timestamp: type('string').describe('Timestamp from the event'),
  eventType: type('string').describe('The type of event that was triggered'),
  puuid: type('string').describe('The puuid that triggered the event (Encrypted)'),
})

export type TournamentV5LobbyEventV5DTO = typeof TournamentV5LobbyEventV5DTOSchema.infer

export const TournamentV5LobbyEventV5DTOWrapperSchema = type({
  eventList: type(TournamentV5LobbyEventV5DTOSchema).array(),
})

export type TournamentV5LobbyEventV5DTOWrapper =
  typeof TournamentV5LobbyEventV5DTOWrapperSchema.infer

export const TournamentV5ProviderRegistrationParametersV5Schema = type({
  region: type
    .enumerated(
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
    )
    .describe(
      'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)',
    ),
  url: type('string').describe(
    "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
  ),
})

export type TournamentV5ProviderRegistrationParametersV5 =
  typeof TournamentV5ProviderRegistrationParametersV5Schema.infer

export const TournamentV5TournamentRegistrationParametersV5Schema = type({
  providerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The provider ID to specify the regional registered provider data to associate this tournament.',
  ),
  'name?': type('string').describe('The optional name of the tournament.'),
})

export type TournamentV5TournamentRegistrationParametersV5 =
  typeof TournamentV5TournamentRegistrationParametersV5Schema.infer

export const ValConsoleMatchV1MatchInfoDtoSchema = type({
  matchId: 'string',
  mapId: 'string',
  'gameLengthMillis?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  gameStartMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  provisioningFlowId: 'string',
  isCompleted: 'boolean',
  customGameName: 'string',
  queueId: 'string',
  gameMode: 'string',
  isRanked: 'boolean',
  seasonId: 'string',
})

export type ValConsoleMatchV1MatchInfoDto = typeof ValConsoleMatchV1MatchInfoDtoSchema.infer

export const ValConsoleMatchV1AbilityCastsDtoSchema = type({
  grenadeCasts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ability1Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ability2Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ultimateCasts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValConsoleMatchV1AbilityCastsDto = typeof ValConsoleMatchV1AbilityCastsDtoSchema.infer

export const ValConsoleMatchV1PlayerStatsDtoSchema = type({
  score: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  roundsPlayed: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  kills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deaths: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  assists: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  playtimeMillis: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'abilityCasts?': ValConsoleMatchV1AbilityCastsDtoSchema,
})

export type ValConsoleMatchV1PlayerStatsDto = typeof ValConsoleMatchV1PlayerStatsDtoSchema.infer

export const ValConsoleMatchV1PlayerDtoSchema = type({
  puuid: 'string',
  gameName: 'string',
  tagLine: 'string',
  teamId: 'string',
  partyId: 'string',
  'characterId?': 'string',
  'stats?': ValConsoleMatchV1PlayerStatsDtoSchema,
  competitiveTier: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  playerCard: 'string',
  playerTitle: 'string',
})

export type ValConsoleMatchV1PlayerDto = typeof ValConsoleMatchV1PlayerDtoSchema.infer

export const ValConsoleMatchV1CoachDtoSchema = type({ puuid: 'string', teamId: 'string' })

export type ValConsoleMatchV1CoachDto = typeof ValConsoleMatchV1CoachDtoSchema.infer

export const ValConsoleMatchV1TeamDtoSchema = type({
  teamId: type('string').describe(
    'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
  ),
  won: 'boolean',
  roundsPlayed: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  roundsWon: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  numPoints: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Team points scored. Number of kills in deathmatch.',
  ),
})

export type ValConsoleMatchV1TeamDto = typeof ValConsoleMatchV1TeamDtoSchema.infer

export const ValConsoleMatchV1LocationDtoSchema = type({
  x: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  y: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValConsoleMatchV1LocationDto = typeof ValConsoleMatchV1LocationDtoSchema.infer

export const ValConsoleMatchV1PlayerLocationsDtoSchema = type({
  puuid: 'string',
  viewRadians: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  location: ValConsoleMatchV1LocationDtoSchema,
})

export type ValConsoleMatchV1PlayerLocationsDto =
  typeof ValConsoleMatchV1PlayerLocationsDtoSchema.infer

export const ValConsoleMatchV1FinishingDamageDtoSchema = type({
  damageType: 'string',
  damageItem: 'string',
  isSecondaryFireMode: 'boolean',
})

export type ValConsoleMatchV1FinishingDamageDto =
  typeof ValConsoleMatchV1FinishingDamageDtoSchema.infer

export const ValConsoleMatchV1KillDtoSchema = type({
  timeSinceGameStartMillis: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  timeSinceRoundStartMillis: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  killer: type('string').describe('PUUID'),
  victim: type('string').describe('PUUID'),
  victimLocation: ValConsoleMatchV1LocationDtoSchema,
  assistants: type('string[]').describe('List of PUUIDs'),
  playerLocations: type(ValConsoleMatchV1PlayerLocationsDtoSchema).array(),
  finishingDamage: ValConsoleMatchV1FinishingDamageDtoSchema,
})

export type ValConsoleMatchV1KillDto = typeof ValConsoleMatchV1KillDtoSchema.infer

export const ValConsoleMatchV1DamageDtoSchema = type({
  receiver: type('string').describe('PUUID'),
  damage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  legshots: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  bodyshots: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  headshots: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValConsoleMatchV1DamageDto = typeof ValConsoleMatchV1DamageDtoSchema.infer

export const ValConsoleMatchV1EconomyDtoSchema = type({
  loadoutValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  weapon: 'string',
  armor: 'string',
  remaining: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  spent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValConsoleMatchV1EconomyDto = typeof ValConsoleMatchV1EconomyDtoSchema.infer

export const ValConsoleMatchV1AbilityDtoSchema = type({
  'grenadeEffects?': 'string',
  'ability1Effects?': 'string',
  'ability2Effects?': 'string',
  'ultimateEffects?': 'string',
})

export type ValConsoleMatchV1AbilityDto = typeof ValConsoleMatchV1AbilityDtoSchema.infer

export const ValConsoleMatchV1PlayerRoundStatsDtoSchema = type({
  puuid: 'string',
  kills: type(ValConsoleMatchV1KillDtoSchema).array(),
  damage: type(ValConsoleMatchV1DamageDtoSchema).array(),
  score: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  economy: ValConsoleMatchV1EconomyDtoSchema,
  ability: ValConsoleMatchV1AbilityDtoSchema,
})

export type ValConsoleMatchV1PlayerRoundStatsDto =
  typeof ValConsoleMatchV1PlayerRoundStatsDtoSchema.infer

export const ValConsoleMatchV1RoundResultDtoSchema = type({
  roundNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  roundResult: 'string',
  roundCeremony: 'string',
  winningTeam: 'string',
  'bombPlanter?': type('string').describe('PUUID of player'),
  'bombDefuser?': type('string').describe('PUUID of player'),
  plantRoundTime: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'plantPlayerLocations?': type(ValConsoleMatchV1PlayerLocationsDtoSchema).array(),
  plantLocation: ValConsoleMatchV1LocationDtoSchema,
  plantSite: 'string',
  defuseRoundTime: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defusePlayerLocations?': type(ValConsoleMatchV1PlayerLocationsDtoSchema).array(),
  defuseLocation: ValConsoleMatchV1LocationDtoSchema,
  playerStats: type(ValConsoleMatchV1PlayerRoundStatsDtoSchema).array(),
  roundResultCode: 'string',
})

export type ValConsoleMatchV1RoundResultDto = typeof ValConsoleMatchV1RoundResultDtoSchema.infer

export const ValConsoleMatchV1MatchDtoSchema = type({
  matchInfo: ValConsoleMatchV1MatchInfoDtoSchema,
  players: type(ValConsoleMatchV1PlayerDtoSchema).array(),
  coaches: type(ValConsoleMatchV1CoachDtoSchema).array(),
  'teams?': type(ValConsoleMatchV1TeamDtoSchema).array(),
  'roundResults?': type(ValConsoleMatchV1RoundResultDtoSchema).array(),
})

export type ValConsoleMatchV1MatchDto = typeof ValConsoleMatchV1MatchDtoSchema.infer

export const ValConsoleMatchV1MatchlistEntryDtoSchema = type({
  matchId: 'string',
  gameStartTimeMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  queueId: 'string',
})

export type ValConsoleMatchV1MatchlistEntryDto =
  typeof ValConsoleMatchV1MatchlistEntryDtoSchema.infer

export const ValConsoleMatchV1MatchlistDtoSchema = type({
  puuid: 'string',
  history: type(ValConsoleMatchV1MatchlistEntryDtoSchema).array(),
})

export type ValConsoleMatchV1MatchlistDto = typeof ValConsoleMatchV1MatchlistDtoSchema.infer

export const ValConsoleMatchV1RecentMatchesDtoSchema = type({
  currentTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  matchIds: type('string[]').describe('A list of recent match ids.'),
})

export type ValConsoleMatchV1RecentMatchesDto = typeof ValConsoleMatchV1RecentMatchesDtoSchema.infer

export const ValConsoleRankedV1PlayerDtoSchema = type({
  'puuid?': type('string').describe('This field may be omitted if the player has been anonymized.'),
  'gameName?': type('string').describe(
    'This field may be omitted if the player has been anonymized.',
  ),
  'tagLine?': type('string').describe(
    'This field may be omitted if the player has been anonymized.',
  ),
  leaderboardRank: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  rankedRating: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  numberOfWins: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ValConsoleRankedV1PlayerDto = typeof ValConsoleRankedV1PlayerDtoSchema.infer

export const ValConsoleRankedV1TierDtoSchema = type({}).describe('UNKNOWN TYPE.')

export type ValConsoleRankedV1TierDto = typeof ValConsoleRankedV1TierDtoSchema.infer

export const ValConsoleRankedV1LeaderboardDtoSchema = type({
  actId: type('string').describe(
    'The act id for the given leaderboard. Act ids can be found using the val-content API.',
  ),
  totalPlayers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of players in the leaderboard.'),
  'query?': 'string',
  shard: type('string').describe('The shard for the given leaderboard.'),
  players: type(ValConsoleRankedV1PlayerDtoSchema).array(),
  'tierDetails?': type(ValConsoleRankedV1TierDtoSchema).array(),
})

export type ValConsoleRankedV1LeaderboardDto = typeof ValConsoleRankedV1LeaderboardDtoSchema.infer

export const ValContentV1LocalizedNamesDtoSchema = type({
  'ar-AE': 'string',
  'de-DE': 'string',
  'en-GB?': 'string',
  'en-US': 'string',
  'es-ES': 'string',
  'es-MX': 'string',
  'fr-FR': 'string',
  'id-ID': 'string',
  'it-IT': 'string',
  'ja-JP': 'string',
  'ko-KR': 'string',
  'pl-PL': 'string',
  'pt-BR': 'string',
  'ru-RU': 'string',
  'th-TH': 'string',
  'tr-TR': 'string',
  'vi-VN': 'string',
  'zh-CN': 'string',
  'zh-TW': 'string',
})

export type ValContentV1LocalizedNamesDto = typeof ValContentV1LocalizedNamesDtoSchema.infer

export const ValContentV1ContentItemDtoSchema = type({
  name: 'string',
  'localizedNames?': ValContentV1LocalizedNamesDtoSchema.describe(
    'This field is excluded from the response when a locale is set',
  ),
  id: 'string',
  assetName: 'string',
  'assetPath?': type('string').describe(
    'This field is only included for maps and game modes. These values are used in the match response.',
  ),
})

export type ValContentV1ContentItemDto = typeof ValContentV1ContentItemDtoSchema.infer

export const ValContentV1ActDtoSchema = type({
  name: 'string',
  'localizedNames?': ValContentV1LocalizedNamesDtoSchema.describe(
    'This field is excluded from the response when a locale is set',
  ),
  id: 'string',
  isActive: 'boolean',
  'parentId?': 'string',
  'type?': 'string',
})

export type ValContentV1ActDto = typeof ValContentV1ActDtoSchema.infer

export const ValContentV1ContentDtoSchema = type({
  version: 'string',
  characters: type(ValContentV1ContentItemDtoSchema).array(),
  maps: type(ValContentV1ContentItemDtoSchema).array(),
  chromas: type(ValContentV1ContentItemDtoSchema).array(),
  skins: type(ValContentV1ContentItemDtoSchema).array(),
  skinLevels: type(ValContentV1ContentItemDtoSchema).array(),
  equips: type(ValContentV1ContentItemDtoSchema).array(),
  gameModes: type(ValContentV1ContentItemDtoSchema).array(),
  sprays: type(ValContentV1ContentItemDtoSchema).array(),
  sprayLevels: type(ValContentV1ContentItemDtoSchema).array(),
  charms: type(ValContentV1ContentItemDtoSchema).array(),
  charmLevels: type(ValContentV1ContentItemDtoSchema).array(),
  playerCards: type(ValContentV1ContentItemDtoSchema).array(),
  playerTitles: type(ValContentV1ContentItemDtoSchema).array(),
  acts: type(ValContentV1ActDtoSchema).array(),
  'ceremonies?': type(ValContentV1ContentItemDtoSchema).array(),
  'totems?': type(ValContentV1ContentItemDtoSchema).array(),
})

export type ValContentV1ContentDto = typeof ValContentV1ContentDtoSchema.infer

export const ValMatchV1MatchInfoDtoSchema = type({
  matchId: 'string',
  mapId: 'string',
  gameVersion: 'string',
  'gameLengthMillis?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  region: 'string',
  gameStartMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  provisioningFlowId: 'string',
  isCompleted: 'boolean',
  customGameName: 'string',
  queueId: 'string',
  gameMode: 'string',
  isRanked: 'boolean',
  seasonId: 'string',
  premierMatchInfo: type({}),
})

export type ValMatchV1MatchInfoDto = typeof ValMatchV1MatchInfoDtoSchema.infer

export const ValMatchV1AbilityCastsDtoSchema = type({
  grenadeCasts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ability1Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ability2Casts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ultimateCasts: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValMatchV1AbilityCastsDto = typeof ValMatchV1AbilityCastsDtoSchema.infer

export const ValMatchV1PlayerStatsDtoSchema = type({
  score: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  roundsPlayed: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  kills: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deaths: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  assists: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  playtimeMillis: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'abilityCasts?': ValMatchV1AbilityCastsDtoSchema,
})

export type ValMatchV1PlayerStatsDto = typeof ValMatchV1PlayerStatsDtoSchema.infer

export const ValMatchV1PlayerDtoSchema = type({
  puuid: 'string',
  gameName: 'string',
  tagLine: 'string',
  teamId: 'string',
  partyId: 'string',
  'characterId?': 'string',
  'stats?': ValMatchV1PlayerStatsDtoSchema,
  competitiveTier: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isObserver: 'boolean',
  playerCard: 'string',
  playerTitle: 'string',
  accountLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValMatchV1PlayerDto = typeof ValMatchV1PlayerDtoSchema.infer

export const ValMatchV1CoachDtoSchema = type({ puuid: 'string', teamId: 'string' })

export type ValMatchV1CoachDto = typeof ValMatchV1CoachDtoSchema.infer

export const ValMatchV1TeamDtoSchema = type({
  teamId: type('string').describe(
    'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
  ),
  won: 'boolean',
  roundsPlayed: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  roundsWon: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  numPoints: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Team points scored. Number of kills in deathmatch.',
  ),
})

export type ValMatchV1TeamDto = typeof ValMatchV1TeamDtoSchema.infer

export const ValMatchV1LocationDtoSchema = type({
  x: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  y: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValMatchV1LocationDto = typeof ValMatchV1LocationDtoSchema.infer

export const ValMatchV1PlayerLocationsDtoSchema = type({
  puuid: 'string',
  viewRadians: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  location: ValMatchV1LocationDtoSchema,
})

export type ValMatchV1PlayerLocationsDto = typeof ValMatchV1PlayerLocationsDtoSchema.infer

export const ValMatchV1FinishingDamageDtoSchema = type({
  damageType: 'string',
  damageItem: 'string',
  isSecondaryFireMode: 'boolean',
})

export type ValMatchV1FinishingDamageDto = typeof ValMatchV1FinishingDamageDtoSchema.infer

export const ValMatchV1KillDtoSchema = type({
  timeSinceGameStartMillis: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  timeSinceRoundStartMillis: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  killer: type('string').describe('PUUID'),
  victim: type('string').describe('PUUID'),
  victimLocation: ValMatchV1LocationDtoSchema,
  assistants: type('string[]').describe('List of PUUIDs'),
  playerLocations: type(ValMatchV1PlayerLocationsDtoSchema).array(),
  finishingDamage: ValMatchV1FinishingDamageDtoSchema,
})

export type ValMatchV1KillDto = typeof ValMatchV1KillDtoSchema.infer

export const ValMatchV1DamageDtoSchema = type({
  receiver: type('string').describe('PUUID'),
  damage: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  legshots: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  bodyshots: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  headshots: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValMatchV1DamageDto = typeof ValMatchV1DamageDtoSchema.infer

export const ValMatchV1EconomyDtoSchema = type({
  loadoutValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  weapon: 'string',
  armor: 'string',
  remaining: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  spent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValMatchV1EconomyDto = typeof ValMatchV1EconomyDtoSchema.infer

export const ValMatchV1AbilityDtoSchema = type({
  'grenadeEffects?': 'string',
  'ability1Effects?': 'string',
  'ability2Effects?': 'string',
  'ultimateEffects?': 'string',
})

export type ValMatchV1AbilityDto = typeof ValMatchV1AbilityDtoSchema.infer

export const ValMatchV1PlayerRoundStatsDtoSchema = type({
  puuid: 'string',
  kills: type(ValMatchV1KillDtoSchema).array(),
  damage: type(ValMatchV1DamageDtoSchema).array(),
  score: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  economy: ValMatchV1EconomyDtoSchema,
  ability: ValMatchV1AbilityDtoSchema,
})

export type ValMatchV1PlayerRoundStatsDto = typeof ValMatchV1PlayerRoundStatsDtoSchema.infer

export const ValMatchV1RoundResultDtoSchema = type({
  roundNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  roundResult: 'string',
  roundCeremony: 'string',
  winningTeam: 'string',
  winningTeamRole: 'string',
  'bombPlanter?': type('string').describe('PUUID of player'),
  'bombDefuser?': type('string').describe('PUUID of player'),
  plantRoundTime: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'plantPlayerLocations?': type(ValMatchV1PlayerLocationsDtoSchema).array(),
  plantLocation: ValMatchV1LocationDtoSchema,
  plantSite: 'string',
  defuseRoundTime: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defusePlayerLocations?': type(ValMatchV1PlayerLocationsDtoSchema).array(),
  defuseLocation: ValMatchV1LocationDtoSchema,
  playerStats: type(ValMatchV1PlayerRoundStatsDtoSchema).array(),
  roundResultCode: 'string',
})

export type ValMatchV1RoundResultDto = typeof ValMatchV1RoundResultDtoSchema.infer

export const ValMatchV1MatchDtoSchema = type({
  matchInfo: ValMatchV1MatchInfoDtoSchema,
  players: type(ValMatchV1PlayerDtoSchema).array(),
  coaches: type(ValMatchV1CoachDtoSchema).array(),
  'teams?': type(ValMatchV1TeamDtoSchema).array(),
  'roundResults?': type(ValMatchV1RoundResultDtoSchema).array(),
})

export type ValMatchV1MatchDto = typeof ValMatchV1MatchDtoSchema.infer

export const ValMatchV1MatchlistEntryDtoSchema = type({
  matchId: 'string',
  gameStartTimeMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  queueId: 'string',
})

export type ValMatchV1MatchlistEntryDto = typeof ValMatchV1MatchlistEntryDtoSchema.infer

export const ValMatchV1MatchlistDtoSchema = type({
  puuid: 'string',
  history: type(ValMatchV1MatchlistEntryDtoSchema).array(),
})

export type ValMatchV1MatchlistDto = typeof ValMatchV1MatchlistDtoSchema.infer

export const ValMatchV1RecentMatchesDtoSchema = type({
  currentTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  matchIds: type('string[]').describe('A list of recent match ids.'),
})

export type ValMatchV1RecentMatchesDto = typeof ValMatchV1RecentMatchesDtoSchema.infer

export const ValRankedV1PlayerDtoSchema = type({
  'puuid?': type('string').describe('This field may be omitted if the player has been anonymized.'),
  'gameName?': type('string').describe(
    'This field may be omitted if the player has been anonymized.',
  ),
  'tagLine?': type('string').describe(
    'This field may be omitted if the player has been anonymized.',
  ),
  leaderboardRank: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  rankedRating: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  numberOfWins: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'competitiveTier?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'prefix?': 'string',
  premierRosterType: 'string',
})

export type ValRankedV1PlayerDto = typeof ValRankedV1PlayerDtoSchema.infer

export const ValRankedV1TierDetailDtoSchema = type({
  rankedRatingThreshold: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  startingPage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  startingIndex: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ValRankedV1TierDetailDto = typeof ValRankedV1TierDetailDtoSchema.infer

export const ValRankedV1LeaderboardDtoSchema = type({
  shard: type('string').describe('The shard for the given leaderboard.'),
  actId: type('string').describe(
    'The act id for the given leaderboard. Act ids can be found using the val-content API.',
  ),
  totalPlayers: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of players in the leaderboard.'),
  players: type(ValRankedV1PlayerDtoSchema).array(),
  'immortalStartingPage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'immortalStartingIndex?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'topTierRRThreshold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'tierDetails?': type({ '[string]': ValRankedV1TierDetailDtoSchema }),
  'startIndex?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'query?': 'string',
})

export type ValRankedV1LeaderboardDto = typeof ValRankedV1LeaderboardDtoSchema.infer

export const ValStatusV1ContentDtoSchema = type({ locale: 'string', content: 'string' })

export type ValStatusV1ContentDto = typeof ValStatusV1ContentDtoSchema.infer

export const ValStatusV1UpdateDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  author: 'string',
  publish: 'boolean',
  publish_locations: type("'riotclient' | 'riotstatus' | 'game'")
    .array()
    .describe('(Legal values: riotclient, riotstatus, game)'),
  translations: type(ValStatusV1ContentDtoSchema).array(),
  created_at: 'string',
  updated_at: 'string',
})

export type ValStatusV1UpdateDto = typeof ValStatusV1UpdateDtoSchema.infer

export const ValStatusV1StatusDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  maintenance_status: type("'scheduled' | 'in_progress' | 'complete'").describe(
    '(Legal values:  scheduled,  in_progress,  complete)',
  ),
  incident_severity: type("'info' | 'warning' | 'critical'").describe(
    '(Legal values:  info,  warning,  critical)',
  ),
  titles: type(ValStatusV1ContentDtoSchema).array(),
  updates: type(ValStatusV1UpdateDtoSchema).array(),
  created_at: 'string',
  archive_at: 'string',
  updated_at: 'string',
  platforms: type("'windows' | 'macos' | 'android' | 'ios' | 'ps4' | 'xbone' | 'switch'")
    .array()
    .describe('(Legal values: windows, macos, android, ios, ps4, xbone, switch)'),
})

export type ValStatusV1StatusDto = typeof ValStatusV1StatusDtoSchema.infer

export const ValStatusV1PlatformDataDtoSchema = type({
  id: 'string',
  name: 'string',
  locales: 'string[]',
  maintenances: type(ValStatusV1StatusDtoSchema).array(),
  incidents: type(ValStatusV1StatusDtoSchema).array(),
})

export type ValStatusV1PlatformDataDto = typeof ValStatusV1PlatformDataDtoSchema.infer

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
  param: { '~standard': type({ puuid: 'string' })['~standard'] },
  response: { '~standard': AccountV1AccountDtoSchema['~standard'] },
})

export const getRiotAccountV1AccountsByRiotIdGameNameTagLineHandler = defineHandler({
  param: { '~standard': type({ tagLine: 'string', gameName: 'string' })['~standard'] },
  response: { '~standard': AccountV1AccountDtoSchema['~standard'] },
})

export const getRiotAccountV1AccountsMeHandler = defineHandler({
  response: { '~standard': AccountV1AccountDtoSchema['~standard'] },
})

export const getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidHandler = defineHandler({
  param: { '~standard': type({ game: "'val' | 'lor' | '2xko'", puuid: 'string' })['~standard'] },
  response: { '~standard': AccountV1ActiveShardDtoSchema['~standard'] },
})

export const getRiotAccountV1RegionByGameGameByPuuidPuuidHandler = defineHandler({
  param: { '~standard': type({ puuid: 'string', game: "'lol' | 'tft'" })['~standard'] },
  response: { '~standard': AccountV1AccountRegionDTOSchema['~standard'] },
})

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: { '~standard': type({ encryptedPUUID: 'string' })['~standard'] },
  response: { '~standard': type(ChampionMasteryV4ChampionMasteryDtoSchema).array()['~standard'] },
})

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDByChampionChampionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        encryptedPUUID: 'string',
        championId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': ChampionMasteryV4ChampionMasteryDtoSchema['~standard'] },
  })

export const getLolChampionMasteryV4ChampionMasteriesByPuuidEncryptedPUUIDTopHandler =
  defineHandler({
    param: { '~standard': type({ encryptedPUUID: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type(ChampionMasteryV4ChampionMasteryDtoSchema).array()['~standard'] },
  })

export const getLolChampionMasteryV4ScoresByPuuidEncryptedPUUIDHandler = defineHandler({
  param: { '~standard': type({ encryptedPUUID: 'string' })['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getLolPlatformV3ChampionRotationsHandler = defineHandler({
  response: { '~standard': ChampionV3ChampionInfoSchema['~standard'] },
})

export const getLolClashV1PlayersByPuuidPuuidHandler = defineHandler({
  param: { '~standard': type({ puuid: 'string' })['~standard'] },
  response: { '~standard': type(ClashV1PlayerDtoSchema).array()['~standard'] },
})

export const getLolClashV1TeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': ClashV1TeamDtoSchema['~standard'] },
})

export const getLolClashV1TournamentsHandler = defineHandler({
  response: { '~standard': type(ClashV1TournamentDtoSchema).array()['~standard'] },
})

export const getLolClashV1TournamentsByTeamTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': ClashV1TournamentDtoSchema['~standard'] },
})

export const getLolClashV1TournamentsTournamentIdHandler = defineHandler({
  param: {
    '~standard': type({
      tournamentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ClashV1TournamentDtoSchema['~standard'] },
})

export const getLolLeagueExpV4EntriesQueueTierDivisionHandler = defineHandler({
  param: {
    '~standard': type({
      queue: "'RANKED_SOLO_5x5' | 'RANKED_TFT' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'",
      tier: "'CHALLENGER' | 'GRANDMASTER' | 'MASTER' | 'DIAMOND' | 'EMERALD' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE' | 'IRON'",
      division: "'I' | 'II' | 'III' | 'IV'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(LeagueExpV4LeagueEntryDTOSchema).array()['~standard'] },
})

export const getLolLeagueV4ChallengerleaguesByQueueQueueHandler = defineHandler({
  param: {
    '~standard': type({ queue: "'RANKED_SOLO_5x5' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'" })[
      '~standard'
    ],
  },
  response: { '~standard': LeagueV4LeagueListDTOSchema['~standard'] },
})

export const getLolLeagueV4EntriesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: { '~standard': type({ encryptedPUUID: 'string' })['~standard'] },
  response: { '~standard': type(LeagueV4LeagueEntryDTOSchema).array()['~standard'] },
})

export const getLolLeagueV4EntriesQueueTierDivisionHandler = defineHandler({
  param: {
    '~standard': type({
      division: "'I' | 'II' | 'III' | 'IV'",
      tier: "'DIAMOND' | 'EMERALD' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE' | 'IRON'",
      queue: "'RANKED_SOLO_5x5' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(LeagueV4LeagueEntryDTOSchema).array()['~standard'] },
})

export const getLolLeagueV4GrandmasterleaguesByQueueQueueHandler = defineHandler({
  param: {
    '~standard': type({ queue: "'RANKED_SOLO_5x5' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'" })[
      '~standard'
    ],
  },
  response: { '~standard': LeagueV4LeagueListDTOSchema['~standard'] },
})

export const getLolLeagueV4MasterleaguesByQueueQueueHandler = defineHandler({
  param: {
    '~standard': type({ queue: "'RANKED_SOLO_5x5' | 'RANKED_FLEX_SR' | 'RANKED_FLEX_TT'" })[
      '~standard'
    ],
  },
  response: { '~standard': LeagueV4LeagueListDTOSchema['~standard'] },
})

export const getLolChallengesV1ChallengesConfigHandler = defineHandler({
  response: { '~standard': type(LolChallengesV1ChallengeConfigInfoDtoSchema).array()['~standard'] },
})

export const getLolChallengesV1ChallengesPercentilesHandler = defineHandler({
  response: { '~standard': type({ '[string]': type({ '[string]': 'number' }) })['~standard'] },
})

export const getLolChallengesV1ChallengesChallengeIdConfigHandler = defineHandler({
  param: {
    '~standard': type({
      challengeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': LolChallengesV1ChallengeConfigInfoDtoSchema['~standard'] },
})

export const getLolChallengesV1ChallengesChallengeIdLeaderboardsByLevelLevelHandler = defineHandler(
  {
    param: {
      '~standard': type({
        level:
          "'NONE' | 'IRON' | 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND' | 'MASTER' | 'GRANDMASTER' | 'CHALLENGER' | 'HIGHEST_NOT_LEADERBOARD_ONLY' | 'HIGHEST' | 'LOWEST'",
        challengeId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type(LolChallengesV1ApexPlayerInfoDtoSchema).array()['~standard'] },
  },
)

export const getLolChallengesV1ChallengesChallengeIdPercentilesHandler = defineHandler({
  param: {
    '~standard': type({
      challengeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type({ '[string]': 'number' })['~standard'] },
})

export const getLolChallengesV1PlayerDataPuuidHandler = defineHandler({
  param: { '~standard': type({ puuid: 'string' })['~standard'] },
  response: { '~standard': LolChallengesV1PlayerInfoDtoSchema['~standard'] },
})

export const getLolRsoMatchV1MatchesIdsHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': "'ranked' | 'normal' | 'tourney' | 'tutorial'",
      'queue?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'endTime?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'startTime?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getLolRsoMatchV1MatchesMatchIdHandler = defineHandler({
  param: { '~standard': type({ matchId: 'string' })['~standard'] },
  response: { '~standard': MatchV5MatchDtoSchema['~standard'] },
})

export const getLolRsoMatchV1MatchesMatchIdTimelineHandler = defineHandler({
  param: { '~standard': type({ matchId: 'string' })['~standard'] },
  response: { '~standard': MatchV5TimelineDtoSchema['~standard'] },
})

export const getLolStatusV4PlatformDataHandler = defineHandler({
  response: { '~standard': LolStatusV4PlatformDataDtoSchema['~standard'] },
})

export const getLolMatchV5MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: { '~standard': type({ puuid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startTime?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'endTime?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'queue?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': "'ranked' | 'normal' | 'tourney' | 'tutorial'",
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getLolMatchV5MatchesReplaysHandler = defineHandler({
  response: { '~standard': MatchV5ReplayDTOSchema['~standard'] },
})

export const getLolMatchV5MatchesMatchIdHandler = defineHandler({
  param: { '~standard': type({ matchId: 'string' })['~standard'] },
  response: { '~standard': MatchV5MatchDtoSchema['~standard'] },
})

export const getLolMatchV5MatchesMatchIdTimelineHandler = defineHandler({
  param: { '~standard': type({ matchId: 'string' })['~standard'] },
  response: { '~standard': MatchV5TimelineDtoSchema['~standard'] },
})

export const getLolSpectatorTftV5ActiveGamesByPuuidEncryptedPUUIDHandler = defineHandler({
  param: { '~standard': type({ encryptedPUUID: 'string' })['~standard'] },
  response: { '~standard': SpectatorTftV5CurrentGameInfoSchema['~standard'] },
})

export const getLolSpectatorV5ActiveGamesBySummonerEncryptedPUUIDHandler = defineHandler({
  param: { '~standard': type({ encryptedPUUID: 'string' })['~standard'] },
  response: { '~standard': SpectatorV5CurrentGameInfoSchema['~standard'] },
})

export const getLolSummonerV4SummonersByPuuidEncryptedPUUIDHandler = defineHandler({
  param: { '~standard': type({ encryptedPUUID: 'string' })['~standard'] },
  response: { '~standard': SummonerV4SummonerDTOSchema['~standard'] },
})

export const getLolSummonerV4SummonersMeHandler = defineHandler({
  response: { '~standard': SummonerV4SummonerDTOSchema['~standard'] },
})

export const postLolTournamentStubV5CodesHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      tournamentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': TournamentStubV5TournamentCodeParametersV5Schema['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getLolTournamentStubV5CodesTournamentCodeHandler = defineHandler({
  param: { '~standard': type({ tournamentCode: 'string' })['~standard'] },
  response: { '~standard': TournamentStubV5TournamentCodeV5DTOSchema['~standard'] },
})

export const getLolTournamentStubV5LobbyEventsByCodeTournamentCodeHandler = defineHandler({
  param: { '~standard': type({ tournamentCode: 'string' })['~standard'] },
  response: { '~standard': TournamentStubV5LobbyEventV5DTOWrapperSchema['~standard'] },
})

export const postLolTournamentStubV5ProvidersHandler = defineHandler({
  json: { '~standard': TournamentStubV5ProviderRegistrationParametersV5Schema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const postLolTournamentStubV5TournamentsHandler = defineHandler({
  json: { '~standard': TournamentStubV5TournamentRegistrationParametersV5Schema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const postLolTournamentV5CodesHandler = defineHandler({
  query: {
    '~standard': type({
      tournamentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': TournamentV5TournamentCodeParametersV5Schema['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getLolTournamentV5CodesTournamentCodeHandler = defineHandler({
  param: { '~standard': type({ tournamentCode: 'string' })['~standard'] },
  response: { '~standard': TournamentV5TournamentCodeV5DTOSchema['~standard'] },
})

export const putLolTournamentV5CodesTournamentCodeHandler = defineHandler({
  param: { '~standard': type({ tournamentCode: 'string' })['~standard'] },
  json: { '~standard': TournamentV5TournamentCodeUpdateParametersV5Schema['~standard'] },
})

export const getLolTournamentV5GamesByCodeTournamentCodeHandler = defineHandler({
  param: { '~standard': type({ tournamentCode: 'string' })['~standard'] },
  response: { '~standard': type(TournamentV5TournamentGamesV5Schema).array()['~standard'] },
})

export const getLolTournamentV5LobbyEventsByCodeTournamentCodeHandler = defineHandler({
  param: { '~standard': type({ tournamentCode: 'string' })['~standard'] },
  response: { '~standard': TournamentV5LobbyEventV5DTOWrapperSchema['~standard'] },
})

export const postLolTournamentV5ProvidersHandler = defineHandler({
  json: { '~standard': TournamentV5ProviderRegistrationParametersV5Schema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const postLolTournamentV5TournamentsHandler = defineHandler({
  json: { '~standard': TournamentV5TournamentRegistrationParametersV5Schema['~standard'] },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getLorDeckV1DecksMeHandler = defineHandler({
  response: { '~standard': type(LorDeckV1DeckDtoSchema).array()['~standard'] },
})

export const postLorDeckV1DecksMeHandler = defineHandler({
  json: { '~standard': LorDeckV1NewDeckDtoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getLorInventoryV1CardsMeHandler = defineHandler({
  response: { '~standard': type(LorInventoryV1CardDtoSchema).array()['~standard'] },
})

export const getLorMatchV1MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: { '~standard': type({ puuid: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getLorMatchV1MatchesMatchIdHandler = defineHandler({
  param: { '~standard': type({ matchId: 'string' })['~standard'] },
  response: { '~standard': LorMatchV1MatchDtoSchema['~standard'] },
})

export const getLorRankedV1LeaderboardsHandler = defineHandler({
  response: { '~standard': LorRankedV1LeaderboardDtoSchema['~standard'] },
})

export const getLorStatusV1PlatformDataHandler = defineHandler({
  response: { '~standard': LorStatusV1PlatformDataDtoSchema['~standard'] },
})

export const getRiftboundContentV1ContentsHandler = defineHandler({
  query: { '~standard': type({ 'locale?': 'string' })['~standard'] },
  response: { '~standard': RiftboundContentV1RiftboundContentDTOSchema['~standard'] },
})

export const getTftLeagueV1ByPuuidPuuidHandler = defineHandler({
  param: { '~standard': type({ puuid: 'string' })['~standard'] },
  response: { '~standard': type(TftLeagueV1LeagueEntryDTOSchema).array()['~standard'] },
})

export const getTftLeagueV1ChallengerHandler = defineHandler({
  query: { '~standard': type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" })['~standard'] },
  response: { '~standard': TftLeagueV1LeagueListDTOSchema['~standard'] },
})

export const getTftLeagueV1EntriesTierDivisionHandler = defineHandler({
  param: {
    '~standard': type({
      tier: "'DIAMOND' | 'EMERALD' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE' | 'IRON'",
      division: "'I' | 'II' | 'III' | 'IV'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'",
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(TftLeagueV1LeagueEntryDTOSchema).array()['~standard'] },
})

export const getTftLeagueV1GrandmasterHandler = defineHandler({
  query: { '~standard': type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" })['~standard'] },
  response: { '~standard': TftLeagueV1LeagueListDTOSchema['~standard'] },
})

export const getTftLeagueV1MasterHandler = defineHandler({
  query: { '~standard': type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" })['~standard'] },
  response: { '~standard': TftLeagueV1LeagueListDTOSchema['~standard'] },
})

export const getTftLeagueV1RatedLaddersQueueTopHandler = defineHandler({
  param: { '~standard': type({ queue: "'RANKED_TFT_TURBO'" })['~standard'] },
  response: { '~standard': type(TftLeagueV1TopRatedLadderEntryDtoSchema).array()['~standard'] },
})

export const getTftMatchV1MatchesByPuuidPuuidIdsHandler = defineHandler({
  param: { '~standard': type({ puuid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'endTime?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'startTime?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getTftMatchV1MatchesMatchIdHandler = defineHandler({
  param: { '~standard': type({ matchId: 'string' })['~standard'] },
  response: { '~standard': TftMatchV1MatchDtoSchema['~standard'] },
})

export const getTftStatusV1PlatformDataHandler = defineHandler({
  response: { '~standard': TftStatusV1PlatformDataDtoSchema['~standard'] },
})

export const getTftSummonerV1SummonersByPuuidEncryptedPUUIDHandler = defineHandler({
  param: { '~standard': type({ encryptedPUUID: 'string' })['~standard'] },
  response: { '~standard': TftSummonerV1SummonerDTOSchema['~standard'] },
})

export const getTftSummonerV1SummonersMeHandler = defineHandler({
  response: { '~standard': TftSummonerV1SummonerDTOSchema['~standard'] },
})

export const getValMatchConsoleV1MatchesMatchIdHandler = defineHandler({
  param: { '~standard': type({ matchId: 'string' })['~standard'] },
  response: { '~standard': ValConsoleMatchV1MatchDtoSchema['~standard'] },
})

export const getValMatchConsoleV1MatchlistsByPuuidPuuidHandler = defineHandler({
  param: { '~standard': type({ puuid: 'string' })['~standard'] },
  query: { '~standard': type({ platformType: "'playstation' | 'xbox'" })['~standard'] },
  response: { '~standard': ValConsoleMatchV1MatchlistDtoSchema['~standard'] },
})

export const getValMatchConsoleV1RecentMatchesByQueueQueueHandler = defineHandler({
  param: {
    '~standard': type({
      queue:
        "'console_unrated' | 'console_swiftplay' | 'console_hurm' | 'console_deathmatch' | 'console_competitive' | 'console_skirmish2v2' | 'console_skirmishascension1v1' | 'console_skirmishascension2v2' | 'console_abilitydraftarena'",
    })['~standard'],
  },
  response: { '~standard': ValConsoleMatchV1RecentMatchesDtoSchema['~standard'] },
})

export const getValConsoleRankedV1LeaderboardsByActActIdHandler = defineHandler({
  param: { '~standard': type({ actId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      platformType: "'playstation' | 'xbox'",
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ValConsoleRankedV1LeaderboardDtoSchema['~standard'] },
})

export const getValContentV1ContentsHandler = defineHandler({
  query: { '~standard': type({ 'locale?': 'string' })['~standard'] },
  response: { '~standard': ValContentV1ContentDtoSchema['~standard'] },
})

export const getValMatchV1MatchesMatchIdHandler = defineHandler({
  param: { '~standard': type({ matchId: 'string' })['~standard'] },
  response: { '~standard': ValMatchV1MatchDtoSchema['~standard'] },
})

export const getValMatchV1MatchlistsByPuuidPuuidHandler = defineHandler({
  param: { '~standard': type({ puuid: 'string' })['~standard'] },
  response: { '~standard': ValMatchV1MatchlistDtoSchema['~standard'] },
})

export const getValMatchV1RecentMatchesByQueueQueueHandler = defineHandler({
  param: {
    '~standard': type({
      queue:
        "'competitive' | 'unrated' | 'spikerush' | 'tournamentmode' | 'deathmatch' | 'onefa' | 'ggteam' | 'hurm' | 'swiftplay' | 'skirmish2v2' | 'skirmishascension1v1' | 'skirmishascension2v2' | 'test' | 'abilitydraftarena'",
    })['~standard'],
  },
  response: { '~standard': ValMatchV1RecentMatchesDtoSchema['~standard'] },
})

export const getValRankedV1LeaderboardsByActActIdHandler = defineHandler({
  param: { '~standard': type({ actId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ValRankedV1LeaderboardDtoSchema['~standard'] },
})

export const getValStatusV1PlatformDataHandler = defineHandler({
  response: { '~standard': ValStatusV1PlatformDataDtoSchema['~standard'] },
})

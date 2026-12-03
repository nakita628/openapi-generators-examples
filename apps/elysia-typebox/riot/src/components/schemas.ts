import { t } from 'elysia'

export const ErrorSchema = t.Object({
  status: t.Optional(
    t.Object({
      status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      message: t.Optional(t.String()),
    }),
  ),
})

export const AccountV1AccountDtoSchema = t.Object(
  {
    puuid: t.String({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
    gameName: t.Optional(
      t.String({
        description:
          "This field may be excluded from the response if the account doesn't have a gameName.",
      }),
    ),
    tagLine: t.Optional(
      t.String({
        description:
          "This field may be excluded from the response if the account doesn't have a tagLine.",
      }),
    ),
  },
  { title: 'AccountDto' },
)

export const AccountV1AccountRegionDTOSchema = t.Object(
  {
    puuid: t.String({
      description: 'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
    }),
    game: t.String({ description: 'Game to lookup active region' }),
    region: t.String({ description: 'Player active region' }),
  },
  { title: 'AccountRegionDTO', description: 'Account region' },
)

export const AccountV1ActiveShardDtoSchema = t.Object(
  { puuid: t.String(), game: t.String(), activeShard: t.String() },
  { title: 'ActiveShardDto' },
)

export const ChampionMasteryV4RewardConfigDtoSchema = t.Object(
  {
    rewardValue: t.String({ description: 'Reward value' }),
    rewardType: t.String({ description: 'Reward type' }),
    maximumReward: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximun reward',
    }),
  },
  {
    title: 'RewardConfigDto',
    description: 'This object contains required reward config information.',
  },
)

export const ChampionMasteryV4NextSeasonMilestonesDtoSchema = t.Object(
  {
    requireGradeCounts: t.Record(
      t.String(),
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rewardMarks: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Reward marks.',
    }),
    bonus: t.Boolean({ description: 'Bonus.' }),
    rewardConfig: t.Optional(ChampionMasteryV4RewardConfigDtoSchema),
    totalGamesRequires: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    title: 'NextSeasonMilestonesDto',
    description: 'This object contains required next season milestone information.',
  },
)

export const ChampionMasteryV4ChampionMasteryDtoSchema = t.Object(
  {
    puuid: t.String({
      description: 'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
    }),
    championPointsUntilNextLevel: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion.',
    }),
    chestGranted: t.Optional(
      t.Boolean({ description: 'Is chest granted for this champion or not in current season.' }),
    ),
    championId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Champion ID for this entry.',
    }),
    lastPlayTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Last time this champion was played by this player - in Unix milliseconds time format.',
    }),
    championLevel: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Champion level for specified player and champion combination.',
    }),
    championPoints: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Total number of champion points for this player and champion combination - they are used to determine championLevel.',
    }),
    championPointsSinceLastLevel: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of points earned since current level has been achieved.',
    }),
    markRequiredForNextLevel: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    championSeasonMilestone: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    nextSeasonMilestone: ChampionMasteryV4NextSeasonMilestonesDtoSchema,
    tokensEarned: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0.',
    }),
    milestoneGrades: t.Optional(t.Array(t.String())),
  },
  {
    title: 'ChampionMasteryDto',
    description:
      'This object contains single Champion Mastery information for player and champion combination.',
  },
)

export const ChampionV3ChampionInfoSchema = t.Object(
  {
    newplayer: t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sr: t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { title: 'ChampionInfo' },
)

export const ChampionV3ArraySchema = t.Object({}, { title: 'array', description: 'UNKNOWN TYPE.' })

export const ClashV1PlayerDtoSchema = t.Object(
  {
    puuid: t.String(),
    teamId: t.Optional(t.String()),
    position: t.UnionEnum(['UNSELECTED', 'FILL', 'TOP', 'JUNGLE', 'MIDDLE', 'BOTTOM', 'UTILITY'], {
      description: '(Legal values:  UNSELECTED,  FILL,  TOP,  JUNGLE,  MIDDLE,  BOTTOM,  UTILITY)',
      default: undefined,
    }),
    role: t.UnionEnum(['CAPTAIN', 'MEMBER'], {
      description: '(Legal values:  CAPTAIN,  MEMBER)',
      default: undefined,
    }),
  },
  { title: 'PlayerDto' },
)

export const ClashV1TeamDtoSchema = t.Object(
  {
    id: t.String(),
    tournamentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    name: t.String(),
    iconId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    tier: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    captain: t.String({ description: 'Summoner ID of the team captain.' }),
    abbreviation: t.String(),
    players: t.Array(ClashV1PlayerDtoSchema, { description: 'Team members.' }),
  },
  { title: 'TeamDto' },
)

export const ClashV1TournamentPhaseDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    registrationTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    startTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    cancelled: t.Boolean(),
  },
  { title: 'TournamentPhaseDto' },
)

export const ClashV1TournamentDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    themeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    nameKey: t.String(),
    nameKeySecondary: t.String(),
    schedule: t.Array(ClashV1TournamentPhaseDtoSchema, { description: 'Tournament phase.' }),
  },
  { title: 'TournamentDto' },
)

export const LeagueExpV4MiniSeriesDTOSchema = t.Object(
  {
    losses: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    progress: t.String(),
    target: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wins: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'MiniSeriesDTO' },
)

export const LeagueExpV4LeagueEntryDTOSchema = t.Object(
  {
    leagueId: t.Optional(t.String()),
    summonerId: t.Optional(t.String({ description: "Player's summonerId (Encrypted)" })),
    puuid: t.String({ description: "Player's encrypted puuid." }),
    queueType: t.String(),
    tier: t.String(),
    rank: t.String({ description: "The player's division within a tier." }),
    leaguePoints: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wins: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Winning team on Summoners Rift. First placement in Teamfight Tactics.',
    }),
    losses: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Losing team on Summoners Rift. Second through eighth placement in Teamfight Tactics.',
    }),
    hotStreak: t.Boolean(),
    veteran: t.Boolean(),
    freshBlood: t.Boolean(),
    inactive: t.Boolean(),
    miniSeries: t.Optional(LeagueExpV4MiniSeriesDTOSchema),
  },
  { title: 'LeagueEntryDTO' },
)

export const LeagueV4MiniSeriesDTOSchema = t.Object(
  {
    losses: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    progress: t.String(),
    target: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wins: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'MiniSeriesDTO' },
)

export const LeagueV4LeagueItemDTOSchema = t.Object(
  {
    freshBlood: t.Boolean(),
    wins: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Winning team on Summoners Rift.',
    }),
    miniSeries: t.Optional(LeagueV4MiniSeriesDTOSchema),
    inactive: t.Boolean(),
    veteran: t.Boolean(),
    hotStreak: t.Boolean(),
    rank: t.String(),
    leaguePoints: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    losses: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Losing team on Summoners Rift.',
    }),
    puuid: t.String({ description: "Player's encrypted puuid." }),
    summonerId: t.Optional(
      t.String({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      }),
    ),
  },
  { title: 'LeagueItemDTO' },
)

export const LeagueV4LeagueListDTOSchema = t.Object(
  {
    leagueId: t.Optional(t.String()),
    entries: t.Array(LeagueV4LeagueItemDTOSchema),
    tier: t.String(),
    name: t.Optional(t.String()),
    queue: t.Optional(t.String()),
  },
  { title: 'LeagueListDTO' },
)

export const LeagueV4LeagueEntryDTOSchema = t.Object(
  {
    leagueId: t.Optional(t.String()),
    puuid: t.String({ description: "Player's encrypted puuid." }),
    queueType: t.String(),
    tier: t.Optional(t.String()),
    rank: t.Optional(t.String({ description: "The player's division within a tier." })),
    leaguePoints: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wins: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Winning team on Summoners Rift.',
    }),
    losses: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Losing team on Summoners Rift.',
    }),
    hotStreak: t.Boolean(),
    veteran: t.Boolean(),
    freshBlood: t.Boolean(),
    inactive: t.Boolean(),
    miniSeries: t.Optional(LeagueV4MiniSeriesDTOSchema),
    summonerId: t.Optional(
      t.String({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      }),
    ),
  },
  { title: 'LeagueEntryDTO' },
)

export const LolChallengesV1ChallengeConfigInfoDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    localizedNames: t.Record(t.String(), t.Record(t.String(), t.String())),
    state: t.UnionEnum(['DISABLED', 'HIDDEN', 'ENABLED', 'ARCHIVED'], {
      description:
        'DISABLED - not visible and not calculated, HIDDEN - not visible, but calculated, ENABLED - visible and calculated, ARCHIVED - visible, but not calculated',
      default: undefined,
    }),
    tracking: t.Optional(
      t.UnionEnum(['LIFETIME', 'SEASON'], {
        description:
          'LIFETIME - stats are incremented without reset, SEASON - stats are accumulated by season and reset at the beginning of new season',
        default: undefined,
      }),
    ),
    startTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    leaderboard: t.Boolean(),
    thresholds: t.Record(t.String(), t.Number({ format: 'double' })),
  },
  { title: 'ChallengeConfigInfoDto' },
)

export const LolChallengesV1StateSchema = t.Object(
  {},
  {
    title: 'State',
    description:
      'DISABLED - not visible and not calculated,\nHIDDEN - not visible, but calculated,\nENABLED - visible and calculated,\nARCHIVED - visible, but not calculated',
  },
)

export const LolChallengesV1TrackingSchema = t.Object(
  {},
  {
    title: 'Tracking',
    description:
      'LIFETIME - stats are incremented without reset,\nSEASON - stats are accumulated by season and reset at the beginning of new season',
  },
)

export const LolChallengesV1ApexPlayerInfoDtoSchema = t.Object(
  {
    puuid: t.String(),
    value: t.Number({ format: 'double' }),
    position: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'ApexPlayerInfoDto' },
)

export const LolChallengesV1LevelSchema = t.Object(
  {},
  {
    title: 'Level',
    description:
      '0 NONE,\n1 IRON,\n2 BRONZE,\n3 SILVER,\n4 GOLD,\n5 PLATINUM,\n6 DIAMOND,\n7 MASTER,\n8 GRANDMASTER,\n9 CHALLENGER',
  },
)

export const LolChallengesV1ChallengeInfoDtoSchema = t.Object(
  {
    percentile: t.Number({ format: 'double' }),
    playersInLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    achievedTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    value: t.Number({ format: 'double' }),
    challengeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    level: t.UnionEnum(
      [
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
      ],
      {
        description:
          '(Legal values:  NONE,  IRON,  BRONZE,  SILVER,  GOLD,  PLATINUM,  DIAMOND,  MASTER,  GRANDMASTER,  CHALLENGER,  HIGHEST_NOT_LEADERBOARD_ONLY,  HIGHEST,  LOWEST)',
        default: undefined,
      },
    ),
    position: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { title: 'ChallengeInfoDto' },
)

export const LolChallengesV1PlayerClientPreferencesDtoSchema = t.Object(
  {
    bannerAccent: t.Optional(t.String()),
    title: t.Optional(t.String()),
    challengeIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    crestBorder: t.Optional(t.String()),
    prestigeCrestBorderLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { title: 'PlayerClientPreferencesDto' },
)

export const LolChallengesV1ChallengePointDtoSchema = t.Object(
  {
    level: t.String(),
    current: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    max: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    percentile: t.Optional(t.Number({ format: 'double' })),
    position: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { title: 'ChallengePointDto' },
)

export const LolChallengesV1PlayerInfoDtoSchema = t.Object(
  {
    challenges: t.Array(LolChallengesV1ChallengeInfoDtoSchema),
    preferences: LolChallengesV1PlayerClientPreferencesDtoSchema,
    totalPoints: LolChallengesV1ChallengePointDtoSchema,
    categoryPoints: t.Record(t.String(), LolChallengesV1ChallengePointDtoSchema),
  },
  { title: 'PlayerInfoDto' },
)

export const LolRsoMatchV1MatchDtoSchema = t.Object(
  {},
  { title: 'MatchDto', description: 'UNKNOWN TYPE.' },
)

export const LolRsoMatchV1TimelineDtoSchema = t.Object(
  {},
  { title: 'TimelineDto', description: 'UNKNOWN TYPE.' },
)

export const LolStatusV4ContentDtoSchema = t.Object(
  { locale: t.String(), content: t.String() },
  { title: 'ContentDto' },
)

export const LolStatusV4UpdateDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    author: t.String(),
    publish: t.Boolean(),
    publish_locations: t.Array(
      t.UnionEnum(['riotclient', 'riotstatus', 'game'], { default: undefined }),
      { description: '(Legal values: riotclient, riotstatus, game)' },
    ),
    translations: t.Array(LolStatusV4ContentDtoSchema),
    created_at: t.String(),
    updated_at: t.String(),
  },
  { title: 'UpdateDto' },
)

export const LolStatusV4StatusDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    maintenance_status: t.Optional(
      t.UnionEnum(['scheduled', 'in_progress', 'complete'], {
        description: '(Legal values:  scheduled,  in_progress,  complete)',
        default: undefined,
      }),
    ),
    incident_severity: t.Optional(
      t.UnionEnum(['info', 'warning', 'critical'], {
        description: '(Legal values:  info,  warning,  critical)',
        default: undefined,
      }),
    ),
    titles: t.Array(LolStatusV4ContentDtoSchema),
    updates: t.Array(LolStatusV4UpdateDtoSchema),
    created_at: t.String(),
    archive_at: t.Optional(t.String()),
    updated_at: t.Optional(t.String()),
    platforms: t.Array(
      t.UnionEnum(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch'], {
        default: undefined,
      }),
      { description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' },
    ),
  },
  { title: 'StatusDto' },
)

export const LolStatusV4PlatformDataDtoSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    locales: t.Array(t.String()),
    maintenances: t.Array(LolStatusV4StatusDtoSchema),
    incidents: t.Array(LolStatusV4StatusDtoSchema),
  },
  { title: 'PlatformDataDto' },
)

export const LorDeckV1DeckDtoSchema = t.Object(
  { id: t.String(), name: t.String(), code: t.String() },
  { title: 'DeckDto' },
)

export const LorDeckV1NewDeckDtoSchema = t.Object(
  { name: t.String(), code: t.String() },
  { title: 'NewDeckDto' },
)

export const LorInventoryV1CardDtoSchema = t.Object(
  { code: t.String(), count: t.String() },
  { title: 'CardDto' },
)

export const LorMatchV1MetadataDtoSchema = t.Object(
  {
    data_version: t.String({ description: 'Match data version.' }),
    match_id: t.String({ description: 'Match id.' }),
    participants: t.Array(t.String(), { description: 'A list of participant PUUIDs.' }),
  },
  { title: 'MetadataDto' },
)

export const LorMatchV1PlayerDtoSchema = t.Object(
  {
    puuid: t.String(),
    deck_id: t.String(),
    deck_code: t.String({
      description:
        'Code for the deck played. Refer to LOR documentation for details on deck codes.',
    }),
    factions: t.Array(t.String()),
    game_outcome: t.String(),
    order_of_play: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The order in which the players took turns.',
    }),
  },
  { title: 'PlayerDto' },
)

export const LorMatchV1InfoDtoSchema = t.Object(
  {
    game_mode: t.UnionEnum(['Constructed', 'Expeditions', 'Tutorial'], {
      description: '(Legal values:  Constructed,  Expeditions,  Tutorial)',
      default: undefined,
    }),
    game_type: t.UnionEnum(
      ['Ranked', 'Normal', 'AI', 'Tutorial', 'VanillaTrial', 'Singleton', 'StandardGauntlet'],
      {
        description:
          '(Legal values:  Ranked,  Normal,  AI,  Tutorial,  VanillaTrial,  Singleton,  StandardGauntlet)',
        default: undefined,
      },
    ),
    game_start_time_utc: t.String(),
    game_version: t.String(),
    game_format: t.UnionEnum(['standard', 'eternal'], {
      description: '(Legal values:  standard,  eternal)',
      default: undefined,
    }),
    players: t.Array(LorMatchV1PlayerDtoSchema),
    total_turn_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total turns taken by both players.',
    }),
  },
  { title: 'InfoDto' },
)

export const LorMatchV1MatchDtoSchema = t.Object(
  { metadata: LorMatchV1MetadataDtoSchema, info: LorMatchV1InfoDtoSchema },
  { title: 'MatchDto' },
)

export const LorRankedV1PlayerDtoSchema = t.Object(
  {
    name: t.String(),
    rank: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    lp: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'League points.',
    }),
  },
  { title: 'PlayerDto' },
)

export const LorRankedV1LeaderboardDtoSchema = t.Object(
  {
    players: t.Array(LorRankedV1PlayerDtoSchema, {
      description: 'A list of players in Master tier.',
    }),
  },
  { title: 'LeaderboardDto' },
)

export const LorStatusV1ContentDtoSchema = t.Object(
  { locale: t.String(), content: t.String() },
  { title: 'ContentDto' },
)

export const LorStatusV1UpdateDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    author: t.String(),
    publish: t.Boolean(),
    publish_locations: t.Array(
      t.UnionEnum(['riotclient', 'riotstatus', 'game'], { default: undefined }),
      { description: '(Legal values: riotclient, riotstatus, game)' },
    ),
    translations: t.Array(LorStatusV1ContentDtoSchema),
    created_at: t.String(),
    updated_at: t.String(),
  },
  { title: 'UpdateDto' },
)

export const LorStatusV1StatusDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    maintenance_status: t.UnionEnum(['scheduled', 'in_progress', 'complete'], {
      description: '(Legal values:  scheduled,  in_progress,  complete)',
      default: undefined,
    }),
    incident_severity: t.UnionEnum(['info', 'warning', 'critical'], {
      description: '(Legal values:  info,  warning,  critical)',
      default: undefined,
    }),
    titles: t.Array(LorStatusV1ContentDtoSchema),
    updates: t.Array(LorStatusV1UpdateDtoSchema),
    created_at: t.String(),
    archive_at: t.String(),
    updated_at: t.String(),
    platforms: t.Array(
      t.UnionEnum(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch'], {
        default: undefined,
      }),
      { description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' },
    ),
  },
  { title: 'StatusDto' },
)

export const LorStatusV1PlatformDataDtoSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    locales: t.Array(t.String()),
    maintenances: t.Array(LorStatusV1StatusDtoSchema),
    incidents: t.Array(LorStatusV1StatusDtoSchema),
  },
  { title: 'PlatformDataDto' },
)

export const MatchV5ReplayDTOSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total of replay files',
    }),
    matchFileURLs: t.Array(t.String()),
  },
  { title: 'ReplayDTO' },
)

export const MatchV5MetadataDtoSchema = t.Object(
  {
    dataVersion: t.String({ description: 'Match data version.' }),
    matchId: t.String({ description: 'Match id.' }),
    participants: t.Array(t.String(), { description: 'A list of participant PUUIDs.' }),
  },
  { title: 'MetadataDto' },
)

export const MatchV5ChallengesDtoSchema = t.Object(
  {
    '12AssistStreakCount': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    baronBuffGoldAdvantageOverThreshold: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    controlWardTimeCoverageInRiverOrEnemyHalf: t.Optional(t.Number({ format: 'float' })),
    earliestBaron: t.Optional(t.Number({ format: 'double' })),
    earliestDragonTakedown: t.Optional(t.Number({ format: 'double' })),
    earliestElderDragon: t.Optional(t.Number({ format: 'double' })),
    earlyLaningPhaseGoldExpAdvantage: t.Optional(t.Number({ format: 'double' })),
    fasterSupportQuestCompletion: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
    fastestLegendary: t.Optional(t.Number({ format: 'double' })),
    hadAfkTeammate: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
    highestChampionDamage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    highestCrowdControlScore: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
    highestWardKills: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
    junglerKillsEarlyJungle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killsOnLanersEarlyJungleAsJungler: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    laningPhaseGoldExpAdvantage: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
    legendaryCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxCsAdvantageOnLaneOpponent: t.Optional(t.Number({ format: 'float' })),
    maxLevelLeadLaneOpponent: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mostWardsDestroyedOneSweeper: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mythicItemUsed: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    playedChampSelectPosition: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
    soloTurretsLategame: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    takedownsFirst25Minutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    teleportTakedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    thirdInhibitorDestroyedTime: t.Optional(t.Number({ format: 'double' })),
    threeWardsOneSweeperCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    visionScoreAdvantageLaneOpponent: t.Optional(t.Number({ format: 'float' })),
    InfernalScalePickup: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    fistBumpParticipation: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    voidMonsterKill: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    abilityUses: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    acesBefore15Minutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    alliedJungleMonsterKills: t.Optional(t.Number({ format: 'float' })),
    baronTakedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    blastConeOppositeOpponentCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bountyGold: t.Optional(t.Number({ format: 'double' })),
    buffsStolen: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    completeSupportQuestInTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    controlWardsPlaced: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    damagePerMinute: t.Optional(t.Number({ format: 'float' })),
    damageTakenOnTeamPercentage: t.Optional(t.Number({ format: 'float' })),
    dancedWithRiftHerald: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    deathsByEnemyChamps: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    dodgeSkillShotsSmallWindow: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    doubleAces: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    dragonTakedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    legendaryItemUsed: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    effectiveHealAndShielding: t.Optional(t.Number({ format: 'float' })),
    elderDragonKillsWithOpposingSoul: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    elderDragonMultikills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    enemyChampionImmobilizations: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    enemyJungleMonsterKills: t.Optional(t.Number({ format: 'float' })),
    epicMonsterKillsNearEnemyJungler: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    epicMonsterKillsWithin30SecondsOfSpawn: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    epicMonsterSteals: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    epicMonsterStolenWithoutSmite: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    firstTurretKilled: t.Optional(t.Number({ format: 'double' })),
    firstTurretKilledTime: t.Optional(t.Number({ format: 'float' })),
    flawlessAces: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    fullTeamTakedown: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    gameLength: t.Optional(t.Number({ format: 'float' })),
    getTakedownsInAllLanesEarlyJungleAsLaner: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    goldPerMinute: t.Optional(t.Number({ format: 'float' })),
    hadOpenNexus: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    immobilizeAndKillWithAlly: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    initialBuffCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    initialCrabCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    jungleCsBefore10Minutes: t.Optional(t.Number({ format: 'float' })),
    junglerTakedownsNearDamagedEpicMonster: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    kda: t.Optional(t.Number({ format: 'float' })),
    killAfterHiddenWithAlly: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killedChampTookFullTeamDamageSurvived: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killingSprees: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killParticipation: t.Optional(t.Number({ format: 'float' })),
    killsNearEnemyTurret: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killsOnOtherLanesEarlyJungleAsLaner: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killsOnRecentlyHealedByAramPack: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killsUnderOwnTurret: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killsWithHelpFromEpicMonster: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    knockEnemyIntoTeamAndKill: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    kTurretsDestroyedBeforePlatesFall: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    landSkillShotsEarlyGame: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    laneMinionsFirst10Minutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lostAnInhibitor: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxKillDeficit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mejaisFullStackInTime: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    moreEnemyJungleThanOpponent: t.Optional(t.Number({ format: 'float' })),
    multiKillOneSpell: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
      }),
    ),
    multikills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    multikillsAfterAggressiveFlash: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    multiTurretRiftHeraldCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    outerTurretExecutesBefore10Minutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    outnumberedKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    outnumberedNexusKill: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    perfectDragonSoulsTaken: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    perfectGame: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pickKillWithAlly: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    poroExplosions: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    quickCleanse: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    quickFirstTurret: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    quickSoloKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    riftHeraldTakedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    saveAllyFromDeath: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    scuttleCrabKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    shortestTimeToAceFromFirstTakedown: t.Optional(t.Number({ format: 'float' })),
    skillshotsDodged: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    skillshotsHit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    snowballsHit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    soloBaronKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SWARM_DefeatAatrox: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SWARM_DefeatBriar: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SWARM_DefeatMiniBosses: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SWARM_EvolveWeapon: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SWARM_Have3Passives: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SWARM_KillEnemy: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SWARM_PickupGold: t.Optional(t.Number({ format: 'float' })),
    SWARM_ReachLevel50: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SWARM_Survive15Min: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SWARM_WinWith5EvolvedWeapons: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    soloKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    stealthWardsPlaced: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    survivedSingleDigitHpCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    survivedThreeImmobilizesInFight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    takedownOnFirstTurret: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    takedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    takedownsAfterGainingLevelAdvantage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    takedownsBeforeJungleMinionSpawn: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    takedownsFirstXMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    takedownsInAlcove: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    takedownsInEnemyFountain: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    teamBaronKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    teamDamagePercentage: t.Optional(t.Number({ format: 'float' })),
    teamElderDragonKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    teamRiftHeraldKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    tookLargeDamageSurvived: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    turretPlatesTaken: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    turretsTakenWithRiftHerald: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Any player who damages a tower that is destroyed within 30 seconds of a Rift Herald charge will receive credit. A player who does not damage the tower will not receive credit.',
      }),
    ),
    turretTakedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    twentyMinionsIn3SecondsCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    twoWardsOneSweeperCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    unseenRecalls: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    visionScorePerMinute: t.Optional(t.Number({ format: 'float' })),
    wardsGuarded: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    wardTakedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    wardTakedownsBefore20M: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    HealFromMapSources: t.Optional(t.Number({ format: 'double' })),
  },
  { title: 'ChallengesDto', description: 'Challenges DTO' },
)

export const MatchV5MissionsDtoSchema = t.Object(
  {
    playerScore0: t.Optional(t.Number({ format: 'float' })),
    playerScore1: t.Optional(t.Number({ format: 'float' })),
    playerScore2: t.Optional(t.Number({ format: 'float' })),
    playerScore3: t.Optional(t.Number({ format: 'float' })),
    playerScore4: t.Optional(t.Number({ format: 'float' })),
    playerScore5: t.Optional(t.Number({ format: 'float' })),
    playerScore6: t.Optional(t.Number({ format: 'float' })),
    playerScore7: t.Optional(t.Number({ format: 'float' })),
    playerScore8: t.Optional(t.Number({ format: 'float' })),
    playerScore9: t.Optional(t.Number({ format: 'float' })),
    playerScore10: t.Optional(t.Number({ format: 'float' })),
    playerScore11: t.Optional(t.Number({ format: 'float' })),
  },
  { title: 'MissionsDto', description: 'Missions DTO' },
)

export const MatchV5PerkStatsDtoSchema = t.Object(
  {
    defense: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    flex: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    offense: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'PerkStatsDto' },
)

export const MatchV5PerkStyleSelectionDtoSchema = t.Object(
  {
    perk: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    var1: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    var2: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    var3: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'PerkStyleSelectionDto' },
)

export const MatchV5PerkStyleDtoSchema = t.Object(
  {
    description: t.String(),
    selections: t.Array(MatchV5PerkStyleSelectionDtoSchema),
    style: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'PerkStyleDto' },
)

export const MatchV5PerksDtoSchema = t.Object(
  { statPerks: MatchV5PerkStatsDtoSchema, styles: t.Array(MatchV5PerkStyleDtoSchema) },
  { title: 'PerksDto' },
)

export const MatchV5ParticipantPlayerBehaviorDtoSchema = t.Object(
  {
    PlayerBehavior_IsHeroInCombat: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { title: 'ParticipantPlayerBehaviorDto' },
)

export const MatchV5ParticipantDtoSchema = t.Object(
  {
    allInPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Yellow crossed swords',
      }),
    ),
    assistMePings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Green flag',
      }),
    ),
    assists: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    baronKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    bountyLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    champExperience: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    champLevel: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    championId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Prior to patch 11.4, on Feb 18th, 2021, this field returned invalid championIds. We recommend determining the champion based on the championName field for matches played prior to patch 11.4.',
    }),
    championName: t.String(),
    commandPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Blue generic ping (ALT+click)',
      }),
    ),
    championTransform: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "This field is currently only utilized for Kayn's transformations. (Legal values: 0 - None, 1 - Slayer, 2 - Assassin)",
    }),
    consumablesPurchased: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    challenges: t.Optional(MatchV5ChallengesDtoSchema),
    damageDealtToBuildings: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    damageDealtToObjectives: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    damageDealtToTurrets: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    damageSelfMitigated: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    deaths: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    detectorWardsPlaced: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    doubleKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dragonKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    eligibleForProgression: t.Optional(t.Boolean()),
    enemyMissingPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Yellow questionmark',
      }),
    ),
    enemyVisionPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Red eyeball',
      }),
    ),
    firstBloodAssist: t.Boolean(),
    firstBloodKill: t.Boolean(),
    firstTowerAssist: t.Boolean(),
    firstTowerKill: t.Boolean(),
    gameEndedInEarlySurrender: t.Boolean({
      description:
        "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
    }),
    gameEndedInSurrender: t.Boolean(),
    holdPings: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    getBackPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Yellow circle with horizontal line',
      }),
    ),
    goldEarned: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    goldSpent: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    individualPosition: t.String({
      description:
        'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
    }),
    inhibitorKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    inhibitorTakedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    inhibitorsLost: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    item0: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    item1: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    item2: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    item3: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    item4: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    item5: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    item6: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    itemsPurchased: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    killingSprees: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    kills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    lane: t.String(),
    largestCriticalStrike: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    largestKillingSpree: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    largestMultiKill: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    longestTimeSpentLiving: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    magicDamageDealt: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    magicDamageDealtToChampions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    magicDamageTaken: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    missions: t.Optional(MatchV5MissionsDtoSchema),
    neutralMinionsKilled: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'neutralMinionsKilled = mNeutralMinionsKilled, which is incremented on kills of kPet and kJungleMonster',
    }),
    needVisionPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Green ward',
      }),
    ),
    nexusKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    nexusTakedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    nexusLost: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    objectivesStolen: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    objectivesStolenAssists: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    onMyWayPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Blue arrow pointing at ground',
      }),
    ),
    participantId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    playerScore0: t.Optional(t.Number({ format: 'float' })),
    playerScore1: t.Optional(t.Number({ format: 'float' })),
    playerScore2: t.Optional(t.Number({ format: 'float' })),
    playerScore3: t.Optional(t.Number({ format: 'float' })),
    playerScore4: t.Optional(t.Number({ format: 'float' })),
    playerScore5: t.Optional(t.Number({ format: 'float' })),
    playerScore6: t.Optional(t.Number({ format: 'float' })),
    playerScore7: t.Optional(t.Number({ format: 'float' })),
    playerScore8: t.Optional(t.Number({ format: 'float' })),
    playerScore9: t.Optional(t.Number({ format: 'float' })),
    playerScore10: t.Optional(t.Number({ format: 'float' })),
    playerScore11: t.Optional(t.Number({ format: 'float' })),
    pentaKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    perks: MatchV5PerksDtoSchema,
    physicalDamageDealt: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    physicalDamageDealtToChampions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    physicalDamageTaken: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    placement: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    playerAugment1: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    playerAugment2: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    playerAugment3: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    playerAugment4: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    playerSubteamId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pushPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Green minion',
      }),
    ),
    profileIcon: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    puuid: t.String(),
    quadraKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    riotIdGameName: t.Optional(t.String()),
    riotIdTagline: t.Optional(t.String()),
    role: t.String(),
    sightWardsBoughtInGame: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    spell1Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    spell2Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    spell3Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    spell4Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    subteamPlacement: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    summoner1Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    summoner1Id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    summoner2Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    summoner2Id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    summonerId: t.String(),
    summonerLevel: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    summonerName: t.String(),
    teamEarlySurrendered: t.Boolean(),
    teamId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    teamPosition: t.String({
      description:
        'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
    }),
    timeCCingOthers: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    timePlayed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalAllyJungleMinionsKilled: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalDamageDealt: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalDamageDealtToChampions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    totalDamageShieldedOnTeammates: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    totalDamageTaken: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalEnemyJungleMinionsKilled: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalHeal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHeal is incremented by the amount of health received. This includes healing enemies, jungle monsters, yourself, etc',
    }),
    totalHealsOnTeammates: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHealsOnTeammates is incremented by the amount of health received.  This is post modified, so if you heal someone missing 5 health for 100 you will get +5 totalHealsOnTeammates',
    }),
    totalMinionsKilled: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'totalMillionsKilled = mMinionsKilled, which is only incremented on kills of kTeamMinion, kMeleeLaneMinion, kSuperLaneMinion, kRangedLaneMinion and kSiegeLaneMinion',
    }),
    totalTimeCCDealt: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalTimeSpentDead: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalUnitsHealed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    tripleKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    trueDamageDealt: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    trueDamageDealtToChampions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    trueDamageTaken: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    turretKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    turretTakedowns: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    turretsLost: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    unrealKills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    visionScore: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    visionClearedPings: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    visionWardsBoughtInGame: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    wardsKilled: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wardsPlaced: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    win: t.Boolean(),
    baitPings: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    dangerPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'https://github.com/RiotGames/developer-relations/issues/870',
      }),
    ),
    basicPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'https://github.com/RiotGames/developer-relations/issues/814',
      }),
    ),
    playerAugment5: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    playerAugment6: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    riotIdName: t.Optional(
      t.String({
        description:
          'Deprecated, use `riotIdGameName`. This field name was briefly used instead of `riotIdGameName`, prior to patch 14.5.',
      }),
    ),
    retreatPings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'https://github.com/RiotGames/developer-relations/issues/814',
      }),
    ),
    championSkinId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    damageDealtToEpicMonsters: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    roleBoundItem: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerBehavior: t.Optional(MatchV5ParticipantPlayerBehaviorDtoSchema),
    causedGameEndFromIGNBSurrender: t.Optional(t.Boolean()),
    gameEndedInIGNBSurrender: t.Optional(t.Boolean()),
    positionAssignedByMatchmaking: t.Optional(t.String()),
    selectedRolePreferences: t.Optional(t.String()),
    teamIGNBSurrendered: t.Optional(t.Boolean()),
    wasPremadeWithIGNBGameEndCauser: t.Optional(t.Boolean()),
    wasPremadeWithSevereTransgressor: t.Optional(t.Boolean()),
    wasSevereTransgressor: t.Optional(t.Boolean()),
  },
  { title: 'ParticipantDto' },
)

export const MatchV5BanDtoSchema = t.Object(
  {
    championId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pickTurn: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'BanDto' },
)

export const MatchV5ObjectiveDtoSchema = t.Object(
  {
    first: t.Boolean(),
    kills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'ObjectiveDto' },
)

export const MatchV5ObjectivesDtoSchema = t.Object(
  {
    baron: MatchV5ObjectiveDtoSchema,
    champion: MatchV5ObjectiveDtoSchema,
    dragon: MatchV5ObjectiveDtoSchema,
    horde: t.Optional(MatchV5ObjectiveDtoSchema),
    inhibitor: MatchV5ObjectiveDtoSchema,
    riftHerald: MatchV5ObjectiveDtoSchema,
    tower: MatchV5ObjectiveDtoSchema,
    atakhan: t.Optional(MatchV5ObjectiveDtoSchema),
  },
  { title: 'ObjectivesDto' },
)

export const MatchV5FeatDtoSchema = t.Object(
  {
    featState: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { title: 'FeatDto' },
)

export const MatchV5FeatsDtoSchema = t.Object(
  {
    EPIC_MONSTER_KILL: t.Optional(MatchV5FeatDtoSchema),
    FIRST_BLOOD: t.Optional(MatchV5FeatDtoSchema),
    FIRST_TURRET: t.Optional(MatchV5FeatDtoSchema),
  },
  { title: 'FeatsDto' },
)

export const MatchV5TeamDtoSchema = t.Object(
  {
    bans: t.Array(MatchV5BanDtoSchema),
    objectives: MatchV5ObjectivesDtoSchema,
    teamId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    win: t.Boolean(),
    feats: t.Optional(MatchV5FeatsDtoSchema),
  },
  { title: 'TeamDto' },
)

export const MatchV5InfoDtoSchema = t.Object(
  {
    endOfGameResult: t.Optional(
      t.String({ description: 'Refer to indicate if the game ended in termination.' }),
    ),
    gameCreation: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Unix timestamp for when the game is created on the game server (i.e., the loading screen).',
    }),
    gameDuration: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "Prior to patch 11.20, this field returns the game length in milliseconds calculated from gameEndTimestamp - gameStartTimestamp. Post patch 11.20, this field returns the max timePlayed of any participant in the game in seconds, which makes the behavior of this field consistent with that of match-v4. The best way to handling the change in this field is to treat the value as milliseconds if the gameEndTimestamp field isn't in the response and to treat the value as seconds if gameEndTimestamp is in the response.",
    }),
    gameEndTimestamp: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp for when match ends on the game server. This timestamp can occasionally be significantly longer than when the match "ends". The most reliable way of determining the timestamp for the end of the match would be to add the max time played of any participant to the gameStartTimestamp. This field was added to match-v5 in patch 11.20 on Oct 5th, 2021.',
      }),
    ),
    gameId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    gameMode: t.String({ description: 'Refer to the Game Constants documentation.' }),
    gameName: t.String(),
    gameStartTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp for when match starts on the game server.',
    }),
    gameType: t.String(),
    gameVersion: t.String({
      description: 'The first two parts can be used to determine the patch a game was played on.',
    }),
    mapId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Refer to the Game Constants documentation.',
    }),
    participants: t.Array(MatchV5ParticipantDtoSchema),
    platformId: t.String({ description: 'Platform where the match was played.' }),
    queueId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Refer to the Game Constants documentation.',
    }),
    teams: t.Array(MatchV5TeamDtoSchema),
    tournamentCode: t.Optional(
      t.String({
        description:
          'Tournament code used to generate the match. This field was added to match-v5 in patch 11.13 on June 23rd, 2021.',
      }),
    ),
    gameModeMutators: t.Optional(t.Array(t.String())),
  },
  { title: 'InfoDto' },
)

export const MatchV5MatchDtoSchema = t.Object(
  { metadata: MatchV5MetadataDtoSchema, info: MatchV5InfoDtoSchema },
  { title: 'MatchDto' },
)

export const MatchV5MetadataTimeLineDtoSchema = t.Object(
  {
    dataVersion: t.String({ description: 'Match data version.' }),
    matchId: t.String({ description: 'Match id.' }),
    participants: t.Array(t.String(), { description: 'A list of participant PUUIDs.' }),
  },
  { title: 'MetadataTimeLineDto' },
)

export const MatchV5ParticipantTimeLineDtoSchema = t.Object(
  {
    participantId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    puuid: t.String(),
  },
  { title: 'ParticipantTimeLineDto' },
)

export const MatchV5PositionDtoSchema = t.Object(
  {
    x: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    y: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'PositionDto' },
)

export const MatchV5MatchTimelineVictimDamageSchema = t.Object(
  {
    basic: t.Boolean(),
    magicDamage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    name: t.String(),
    participantId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    physicalDamage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    spellName: t.String(),
    spellSlot: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    trueDamage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    type: t.String(),
  },
  { title: 'MatchTimelineVictimDamage' },
)

export const MatchV5EventsTimeLineDtoSchema = t.Object(
  {
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    realTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    type: t.String(),
    itemId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    participantId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    levelUpType: t.Optional(t.String()),
    skillSlot: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    creatorId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    wardType: t.Optional(t.String()),
    level: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    assistingParticipantIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    bounty: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    killStreakLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killerId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    position: t.Optional(MatchV5PositionDtoSchema),
    victimDamageDealt: t.Optional(t.Array(MatchV5MatchTimelineVictimDamageSchema)),
    victimDamageReceived: t.Optional(t.Array(MatchV5MatchTimelineVictimDamageSchema)),
    victimId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    killType: t.Optional(t.String()),
    laneType: t.Optional(t.String()),
    teamId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    multiKillLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    killerTeamId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    monsterType: t.Optional(t.String()),
    monsterSubType: t.Optional(t.String()),
    buildingType: t.Optional(t.String()),
    towerType: t.Optional(t.String()),
    afterId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    beforeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    goldGain: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    gameId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    winningTeam: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    transformType: t.Optional(t.String()),
    name: t.Optional(t.String()),
    shutdownBounty: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    actualStartTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    featType: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    featValue: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    victimTeamfightDamageDealt: t.Optional(t.Array(MatchV5MatchTimelineVictimDamageSchema)),
    victimTeamfightDamageReceived: t.Optional(t.Array(MatchV5MatchTimelineVictimDamageSchema)),
  },
  { title: 'EventsTimeLineDto' },
)

export const MatchV5ChampionStatsDtoSchema = t.Object(
  {
    abilityHaste: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    abilityPower: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    armor: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    armorPen: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    armorPenPercent: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attackDamage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attackSpeed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    bonusArmorPenPercent: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    bonusMagicPenPercent: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ccReduction: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    cooldownReduction: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    health: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    healthMax: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    healthRegen: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    lifesteal: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    magicPen: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    magicPenPercent: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    magicResist: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    movementSpeed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    omnivamp: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    physicalVamp: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    power: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    powerMax: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    powerRegen: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    spellVamp: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'ChampionStatsDto' },
)

export const MatchV5DamageStatsDtoSchema = t.Object(
  {
    magicDamageDone: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    magicDamageDoneToChampions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    magicDamageTaken: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    physicalDamageDone: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    physicalDamageDoneToChampions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    physicalDamageTaken: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalDamageDone: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalDamageDoneToChampions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    totalDamageTaken: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    trueDamageDone: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    trueDamageDoneToChampions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    trueDamageTaken: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'DamageStatsDto' },
)

export const MatchV5ParticipantFrameDtoSchema = t.Object(
  {
    championStats: MatchV5ChampionStatsDtoSchema,
    currentGold: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    damageStats: MatchV5DamageStatsDtoSchema,
    goldPerSecond: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    jungleMinionsKilled: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    level: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    minionsKilled: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    participantId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    position: MatchV5PositionDtoSchema,
    timeEnemySpentControlled: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    totalGold: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    xp: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'ParticipantFrameDto' },
)

export const MatchV5FramesTimeLineDtoSchema = t.Object(
  {
    events: t.Array(MatchV5EventsTimeLineDtoSchema),
    participantFrames: t.Optional(t.Record(t.String(), MatchV5ParticipantFrameDtoSchema)),
    timestamp: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'FramesTimeLineDto' },
)

export const MatchV5InfoTimeLineDtoSchema = t.Object(
  {
    endOfGameResult: t.Optional(
      t.String({ description: 'Refer to indicate if the game ended in termination.' }),
    ),
    frameInterval: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    gameId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    participants: t.Optional(t.Array(MatchV5ParticipantTimeLineDtoSchema)),
    frames: t.Array(MatchV5FramesTimeLineDtoSchema),
  },
  { title: 'InfoTimeLineDto' },
)

export const MatchV5TimelineDtoSchema = t.Object(
  { metadata: MatchV5MetadataTimeLineDtoSchema, info: MatchV5InfoTimeLineDtoSchema },
  { title: 'TimelineDto' },
)

export const MatchV5ParticipantFramesDtoSchema = t.Object(
  { '1-9': MatchV5ParticipantFrameDtoSchema },
  { title: 'ParticipantFramesDto' },
)

export const RiftboundContentV1CardStatsDTOSchema = t.Object(
  {
    energy: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    might: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    cost: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    power: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { title: 'CardStatsDTO' },
)

export const RiftboundContentV1CardArtDTOSchema = t.Object(
  { thumbnailURL: t.String(), fullURL: t.String(), artist: t.String() },
  { title: 'CardArtDTO' },
)

export const RiftboundContentV1CardDTOSchema = t.Object(
  {
    id: t.String({ description: 'Card ID' }),
    collectorNumber: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    set: t.String(),
    name: t.String({ description: 'Card Name' }),
    description: t.String(),
    type: t.String({ description: 'Card Type' }),
    rarity: t.String(),
    faction: t.String(),
    stats: RiftboundContentV1CardStatsDTOSchema,
    art: RiftboundContentV1CardArtDTOSchema,
    flavorText: t.String(),
    tags: t.Array(t.String()),
    subtitle: t.String(),
    effect: t.String({ description: 'Optional field' }),
  },
  { title: 'CardDTO' },
)

export const RiftboundContentV1SetDTOSchema = t.Object(
  {
    id: t.String({ description: 'Set ID' }),
    name: t.String({ description: 'Set Name' }),
    cards: t.Array(RiftboundContentV1CardDTOSchema),
  },
  { title: 'SetDTO' },
)

export const RiftboundContentV1RiftboundContentDTOSchema = t.Object(
  {
    game: t.String({ description: 'Game Name' }),
    version: t.String({ description: 'Content version' }),
    lastUpdated: t.String({ description: 'ISO Timestamp of content last update' }),
    sets: t.Array(RiftboundContentV1SetDTOSchema),
  },
  { title: 'RiftboundContentDTO' },
)

export const SpectatorTftV5BannedChampionSchema = t.Object(
  {
    pickTurn: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The turn during which the champion was banned',
    }),
    championId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the banned champion',
    }),
    teamId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the team that banned the champion',
    }),
  },
  { title: 'BannedChampion' },
)

export const SpectatorTftV5ObserverSchema = t.Object(
  {
    encryptionKey: t.String({
      description: 'Key used to decrypt the spectator grid game data for playback',
    }),
  },
  { title: 'Observer' },
)

export const SpectatorTftV5PerksSchema = t.Object(
  {
    perkIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'IDs of the perks/runes assigned.',
    }),
    perkStyle: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Primary runes path',
    }),
    perkSubStyle: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Secondary runes path',
    }),
  },
  { title: 'Perks' },
)

export const SpectatorTftV5GameCustomizationObjectSchema = t.Object(
  {
    category: t.String({ description: 'Category identifier for Game Customization' }),
    content: t.String({ description: 'Game Customization content' }),
  },
  { title: 'GameCustomizationObject' },
)

export const SpectatorTftV5CurrentGameParticipantSchema = t.Object(
  {
    championId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the champion played by this participant',
    }),
    perks: t.Optional(SpectatorTftV5PerksSchema),
    profileIconId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the profile icon used by this participant',
    }),
    teamId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "The team ID of this participant, indicating the participant's team",
    }),
    puuid: t.Optional(
      t.String({
        description: 'The encrypted puuid of this participant. null when the player is anonym.',
      }),
    ),
    spell1Id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the first summoner spell used by this participant',
    }),
    spell2Id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the second summoner spell used by this participant',
    }),
    gameCustomizationObjects: t.Array(SpectatorTftV5GameCustomizationObjectSchema, {
      description: 'List of Game Customizations',
    }),
    riotId: t.Optional(t.String()),
  },
  { title: 'CurrentGameParticipant' },
)

export const SpectatorTftV5CurrentGameInfoSchema = t.Object(
  {
    gameId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the game',
    }),
    gameType: t.String({ description: 'The game type' }),
    gameStartTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The game start time represented in epoch milliseconds',
    }),
    mapId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the map',
    }),
    gameLength: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The amount of time in seconds that has passed since the game started',
    }),
    platformId: t.String({
      description: 'The ID of the platform on which the game is being played',
    }),
    gameMode: t.String({ description: 'The game mode' }),
    bannedChampions: t.Array(SpectatorTftV5BannedChampionSchema, {
      description: 'Banned champion information',
    }),
    gameQueueConfigId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The queue type (queue types are documented on the Game Constants page)',
      }),
    ),
    observers: SpectatorTftV5ObserverSchema,
    participants: t.Array(SpectatorTftV5CurrentGameParticipantSchema, {
      description: 'The participant information',
    }),
  },
  { title: 'CurrentGameInfo' },
)

export const SpectatorV5BannedChampionSchema = t.Object(
  {
    pickTurn: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The turn during which the champion was banned',
    }),
    championId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the banned champion',
    }),
    teamId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the team that banned the champion',
    }),
  },
  { title: 'BannedChampion' },
)

export const SpectatorV5ObserverSchema = t.Object(
  {
    encryptionKey: t.String({
      description: 'Key used to decrypt the spectator grid game data for playback',
    }),
  },
  { title: 'Observer' },
)

export const SpectatorV5PerksSchema = t.Object(
  {
    perkIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'IDs of the perks/runes assigned.',
    }),
    perkStyle: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Primary runes path',
    }),
    perkSubStyle: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Secondary runes path',
    }),
  },
  { title: 'Perks' },
)

export const SpectatorV5GameCustomizationObjectSchema = t.Object(
  {
    category: t.String({ description: 'Category identifier for Game Customization' }),
    content: t.String({ description: 'Game Customization content' }),
  },
  { title: 'GameCustomizationObject' },
)

export const SpectatorV5CurrentGameParticipantSchema = t.Object(
  {
    championId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the champion played by this participant',
    }),
    perks: t.Optional(SpectatorV5PerksSchema),
    profileIconId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the profile icon used by this participant',
    }),
    bot: t.Boolean({ description: 'Flag indicating whether or not this participant is a bot' }),
    teamId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "The team ID of this participant, indicating the participant's team",
    }),
    puuid: t.Optional(
      t.String({
        description: 'The encrypted puuid of this participant. null when the player is anonym.',
      }),
    ),
    spell1Id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the first summoner spell used by this participant',
    }),
    spell2Id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the second summoner spell used by this participant',
    }),
    gameCustomizationObjects: t.Array(SpectatorV5GameCustomizationObjectSchema, {
      description: 'List of Game Customizations',
    }),
    riotId: t.Optional(t.String()),
  },
  { title: 'CurrentGameParticipant' },
)

export const SpectatorV5CurrentGameInfoSchema = t.Object(
  {
    gameId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the game',
    }),
    gameType: t.String({ description: 'The game type' }),
    gameStartTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The game start time represented in epoch milliseconds',
    }),
    mapId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the map',
    }),
    gameLength: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The amount of time in seconds that has passed since the game started',
    }),
    platformId: t.String({
      description: 'The ID of the platform on which the game is being played',
    }),
    gameMode: t.String({ description: 'The game mode' }),
    bannedChampions: t.Array(SpectatorV5BannedChampionSchema, {
      description: 'Banned champion information',
    }),
    gameQueueConfigId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The queue type (queue types are documented on the Game Constants page)',
      }),
    ),
    observers: SpectatorV5ObserverSchema,
    participants: t.Array(SpectatorV5CurrentGameParticipantSchema, {
      description: 'The participant information',
    }),
  },
  { title: 'CurrentGameInfo' },
)

export const SummonerV4SummonerDTOSchema = t.Object(
  {
    profileIconId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID of the summoner icon associated with the summoner.',
    }),
    revisionDate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
    }),
    puuid: t.String({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
    summonerLevel: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Summoner level associated with the summoner.',
    }),
    id: t.Optional(
      t.String({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      }),
    ),
  },
  { title: 'SummonerDTO', description: 'represents a summoner' },
)

export const TftLeagueV1MiniSeriesDTOSchema = t.Object(
  {
    losses: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    progress: t.String(),
    target: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wins: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'MiniSeriesDTO' },
)

export const TftLeagueV1LeagueEntryDTOSchema = t.Object(
  {
    puuid: t.Optional(
      t.String({
        description:
          'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
      }),
    ),
    leagueId: t.Optional(
      t.String({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    queueType: t.String(),
    ratedTier: t.Optional(
      t.UnionEnum(['ORANGE', 'PURPLE', 'BLUE', 'GREEN', 'GRAY'], {
        description:
          'Only included for the RANKED_TFT_TURBO queueType.\n             (Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)',
        default: undefined,
      }),
    ),
    ratedRating: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Only included for the RANKED_TFT_TURBO queueType.',
      }),
    ),
    tier: t.Optional(t.String({ description: 'Not included for the RANKED_TFT_TURBO queueType.' })),
    rank: t.Optional(
      t.String({
        description:
          "The player's division within a tier. Not included for the RANKED_TFT_TURBO queueType.",
      }),
    ),
    leaguePoints: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Not included for the RANKED_TFT_TURBO queueType.',
      }),
    ),
    wins: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'First placement.',
    }),
    losses: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Second through eighth placement.',
    }),
    hotStreak: t.Optional(
      t.Boolean({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    veteran: t.Optional(
      t.Boolean({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    freshBlood: t.Optional(
      t.Boolean({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    inactive: t.Optional(
      t.Boolean({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    miniSeries: t.Optional(TftLeagueV1MiniSeriesDTOSchema),
  },
  { title: 'LeagueEntryDTO' },
)

export const TftLeagueV1LeagueItemDTOSchema = t.Object(
  {
    freshBlood: t.Boolean(),
    wins: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'First placement.',
    }),
    miniSeries: t.Optional(TftLeagueV1MiniSeriesDTOSchema),
    inactive: t.Boolean(),
    veteran: t.Boolean(),
    hotStreak: t.Boolean(),
    rank: t.String(),
    leaguePoints: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    losses: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Second through eighth placement.',
    }),
    puuid: t.String({ description: "Player's encrypted puuid." }),
  },
  { title: 'LeagueItemDTO' },
)

export const TftLeagueV1LeagueListDTOSchema = t.Object(
  {
    leagueId: t.Optional(t.String()),
    entries: t.Array(TftLeagueV1LeagueItemDTOSchema),
    tier: t.String(),
    name: t.Optional(t.String()),
    queue: t.Optional(t.String()),
  },
  { title: 'LeagueListDTO' },
)

export const TftLeagueV1TopRatedLadderEntryDtoSchema = t.Object(
  {
    puuid: t.String({ description: "Player's encrypted puuid." }),
    ratedTier: t.UnionEnum(['ORANGE', 'PURPLE', 'BLUE', 'GREEN', 'GRAY'], {
      description: '(Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)',
      default: undefined,
    }),
    ratedRating: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wins: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'First placement.',
    }),
    previousUpdateLadderPosition: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  },
  { title: 'TopRatedLadderEntryDto' },
)

export const TftMatchV1MetadataDtoSchema = t.Object(
  {
    data_version: t.String({ description: 'Match data version.' }),
    match_id: t.String({ description: 'Match id.' }),
    participants: t.Array(t.String(), { description: 'A list of participant PUUIDs.' }),
  },
  { title: 'MetadataDto' },
)

export const TftMatchV1CompanionDtoSchema = t.Object(
  {
    content_ID: t.String(),
    item_ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    skin_ID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    species: t.String(),
  },
  { title: 'CompanionDto' },
)

export const TftMatchV1TraitDtoSchema = t.Object(
  {
    name: t.String({ description: 'Trait name.' }),
    num_units: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of units with this trait.',
    }),
    style: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Current style for this trait. (0 = No style, 1 = Bronze, 2 = Silver, 3 = Gold, 4 = Chromatic)',
      }),
    ),
    tier_current: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Current active tier for the trait.',
    }),
    tier_total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total tiers for the trait.',
      }),
    ),
  },
  { title: 'TraitDto' },
)

export const TftMatchV1UnitDtoSchema = t.Object(
  {
    items: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "A list of the unit's items. Please refer to the Teamfight Tactics documentation for item ids.",
      }),
    ),
    character_id: t.String({
      description: 'This field was introduced in patch 9.22 with data_version 2.',
    }),
    itemNames: t.Optional(t.Array(t.String())),
    chosen: t.Optional(
      t.String({
        description:
          'If a unit is chosen as part of the Fates set mechanic, the chosen trait will be indicated by this field. Otherwise this field is excluded from the response.',
      }),
    ),
    name: t.String({ description: 'Unit name. This field is often left blank.' }),
    rarity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Unit rarity. This doesn't equate to the unit cost.",
    }),
    tier: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Unit tier.',
    }),
  },
  { title: 'UnitDto' },
)

export const TftMatchV1ParticipantMissionsDtoSchema = t.Object(
  {
    Assists: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    DamageDealt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    DamageDealtToObjectives: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    DamageDealtToTurrets: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    DamageTaken: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    DoubleKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    GoldEarned: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    GoldSpent: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    InhibitorsDestroyed: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Kills: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    LargestKillingSpree: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    LargestMultiKill: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    MagicDamageDealt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    MagicDamageDealtToChampions: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    NeutralMinionsKilledTeamJungle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PhysicalDamageDealt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PhysicalDamageTaken: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore0: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore1: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore2: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore3: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore4: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore5: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore6: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore9: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore10: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PlayerScore11: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    QuadraKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Spell1Casts: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Spell2Casts: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Spell3Casts: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Spell4Casts: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    SummonerSpell1Casts: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    TimeCCOthers: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    TotalMinionsKilled: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    TrueDamageDealtToChampions: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    UnrealKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    VisionScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    WardsKilled: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Deaths: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    KillingSprees: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    MagicDamageTaken: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PentaKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PhysicalDamageDealtToChampions: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    TotalDamageDealtToChampions: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    TripleKills: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    TrueDamageDealt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    TrueDamageTaken: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { title: 'ParticipantMissionsDto' },
)

export const TftMatchV1ParticipantDtoSchema = t.Object(
  {
    companion: TftMatchV1CompanionDtoSchema,
    gold_left: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Gold left after participant was eliminated.',
    }),
    last_round: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The round the participant was eliminated in. Note: If the player was eliminated in stage 2-1 their last_round would be 5.',
    }),
    level: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Participant Little Legend level. Note: This is not the number of active units.',
    }),
    placement: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Participant placement upon elimination.',
    }),
    players_eliminated: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of players the participant eliminated.',
    }),
    puuid: t.String(),
    riotIdGameName: t.Optional(t.String()),
    riotIdTagline: t.Optional(t.String()),
    time_eliminated: t.Number({
      format: 'float',
      description: 'The number of seconds before the participant was eliminated.',
    }),
    total_damage_to_players: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Damage the participant dealt to other players.',
    }),
    traits: t.Array(TftMatchV1TraitDtoSchema, {
      description: "A complete list of traits for the participant's active units.",
    }),
    units: t.Array(TftMatchV1UnitDtoSchema, {
      description: 'A list of active units for the participant.',
    }),
    win: t.Optional(t.Boolean()),
    augments: t.Optional(t.Array(t.String())),
    partner_group_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    missions: t.Optional(TftMatchV1ParticipantMissionsDtoSchema),
    skill_tree: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    ),
    pve_score: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pve_wonrun: t.Optional(t.Boolean()),
  },
  { title: 'ParticipantDto' },
)

export const TftMatchV1InfoDtoSchema = t.Object(
  {
    endOfGameResult: t.Optional(t.String()),
    gameCreation: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    gameId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    game_datetime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp.',
    }),
    game_length: t.Number({ format: 'float', description: 'Game length in seconds.' }),
    game_version: t.String({ description: 'Game client version.' }),
    game_variation: t.Optional(
      t.String({
        description:
          'Deprecated. Game variation key. Game variations documented in TFT static data.',
      }),
    ),
    mapId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    participants: t.Array(TftMatchV1ParticipantDtoSchema),
    queue_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Please refer to the League of Legends documentation.',
    }),
    queueId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Please refer to the League of Legends documentation.',
      }),
    ),
    tft_game_type: t.Optional(t.String()),
    tft_set_core_name: t.Optional(t.String()),
    tft_set_number: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Teamfight Tactics set number.',
    }),
  },
  { title: 'InfoDto' },
)

export const TftMatchV1MatchDtoSchema = t.Object(
  { metadata: TftMatchV1MetadataDtoSchema, info: TftMatchV1InfoDtoSchema },
  { title: 'MatchDto' },
)

export const TftStatusV1ContentDtoSchema = t.Object(
  { locale: t.String(), content: t.String() },
  { title: 'ContentDto' },
)

export const TftStatusV1UpdateDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    author: t.String(),
    publish: t.Boolean(),
    publish_locations: t.Array(
      t.UnionEnum(['riotclient', 'riotstatus', 'game'], { default: undefined }),
      { description: '(Legal values: riotclient, riotstatus, game)' },
    ),
    translations: t.Array(TftStatusV1ContentDtoSchema),
    created_at: t.String(),
    updated_at: t.String(),
  },
  { title: 'UpdateDto' },
)

export const TftStatusV1StatusDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    maintenance_status: t.UnionEnum(['scheduled', 'in_progress', 'complete'], {
      description: '(Legal values:  scheduled,  in_progress,  complete)',
      default: undefined,
    }),
    incident_severity: t.UnionEnum(['info', 'warning', 'critical'], {
      description: '(Legal values:  info,  warning,  critical)',
      default: undefined,
    }),
    titles: t.Array(TftStatusV1ContentDtoSchema),
    updates: t.Array(TftStatusV1UpdateDtoSchema),
    created_at: t.String(),
    archive_at: t.String(),
    updated_at: t.String(),
    platforms: t.Array(
      t.UnionEnum(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch'], {
        default: undefined,
      }),
      { description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' },
    ),
  },
  { title: 'StatusDto' },
)

export const TftStatusV1PlatformDataDtoSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    locales: t.Array(t.String()),
    maintenances: t.Array(TftStatusV1StatusDtoSchema),
    incidents: t.Array(TftStatusV1StatusDtoSchema),
  },
  { title: 'PlatformDataDto' },
)

export const TftSummonerV1SummonerDTOSchema = t.Object(
  {
    puuid: t.String({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
    profileIconId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'ID of the summoner icon associated with the summoner.',
    }),
    revisionDate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
    }),
    summonerLevel: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Summoner level associated with the summoner.',
    }),
    id: t.Optional(
      t.String({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      }),
    ),
  },
  { title: 'SummonerDTO', description: 'represents a summoner' },
)

export const TournamentStubV5TournamentCodeParametersV5Schema = t.Object(
  {
    allowedParticipants: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
      }),
    ),
    metadata: t.Optional(
      t.String({
        description:
          'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
      }),
    ),
    teamSize: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 5,
      description: 'The team size of the game. Valid values are 1-5.',
    }),
    pickType: t.UnionEnum(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT'], {
      description:
        'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
      default: undefined,
    }),
    mapType: t.UnionEnum(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC'], {
      description:
        'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
      default: undefined,
    }),
    spectatorType: t.UnionEnum(['NONE', 'LOBBYONLY', 'ALL'], {
      description:
        'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
      default: undefined,
    }),
    enoughPlayers: t.Boolean({
      description: 'Checks if allowed participants are enough to make full teams.',
    }),
  },
  { title: 'TournamentCodeParametersV5' },
)

export const TournamentStubV5TournamentCodeV5DTOSchema = t.Object(
  {
    code: t.String({ description: 'The tournament code.' }),
    lobbyName: t.String({ description: 'The lobby name for the tournament code game.' }),
    metaData: t.String({ description: 'The metadata for tournament code.' }),
    password: t.String({ description: 'The password for the tournament code game.' }),
    teamSize: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The team size for the tournament code game.',
    }),
    providerId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The provider's ID.",
    }),
    pickType: t.String({ description: 'The pick mode for tournament code game.' }),
    tournamentId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The tournament's ID.",
    }),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The tournament code's ID.",
    }),
    region: t.UnionEnum(
      ['BR', 'EUNE', 'EUW', 'JP', 'LAN', 'LAS', 'NA', 'OCE', 'PBE', 'RU', 'TR', 'KR'],
      {
        description:
          "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)",
        default: undefined,
      },
    ),
    map: t.String({ description: 'The game map for the tournament code game' }),
    participants: t.Array(t.String(), {
      description: 'The puuids of the participants (Encrypted)',
    }),
  },
  { title: 'TournamentCodeV5DTO' },
)

export const TournamentStubV5LobbyEventV5DTOSchema = t.Object(
  {
    timestamp: t.String({ description: 'Timestamp from the event' }),
    eventType: t.String({ description: 'The type of event that was triggered' }),
    puuid: t.String({ description: 'The puuid that triggered the event (Encrypted)' }),
  },
  { title: 'LobbyEventV5DTO' },
)

export const TournamentStubV5LobbyEventV5DTOWrapperSchema = t.Object(
  { eventList: t.Array(TournamentStubV5LobbyEventV5DTOSchema) },
  { title: 'LobbyEventV5DTOWrapper' },
)

export const TournamentStubV5ProviderRegistrationParametersV5Schema = t.Object(
  {
    region: t.UnionEnum(
      ['BR', 'EUNE', 'EUW', 'JP', 'LAN', 'LAS', 'NA', 'OCE', 'PBE', 'RU', 'TR', 'KR'],
      {
        description:
          'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)',
        default: undefined,
      },
    ),
    url: t.String({
      description:
        "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
    }),
  },
  { title: 'ProviderRegistrationParametersV5' },
)

export const TournamentStubV5TournamentRegistrationParametersV5Schema = t.Object(
  {
    providerId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The provider ID to specify the regional registered provider data to associate this tournament.',
    }),
    name: t.Optional(t.String({ description: 'The optional name of the tournament.' })),
  },
  { title: 'TournamentRegistrationParametersV5' },
)

export const TournamentV5TournamentCodeParametersV5Schema = t.Object(
  {
    allowedParticipants: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
      }),
    ),
    metadata: t.Optional(
      t.String({
        description:
          'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
      }),
    ),
    teamSize: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 5,
      description: 'The team size of the game. Valid values are 1-5.',
    }),
    pickType: t.UnionEnum(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT'], {
      description:
        'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
      default: undefined,
    }),
    mapType: t.UnionEnum(['SUMMONERS_RIFT', 'HOWLING_ABYSS', 'LEAGUE_CLASSIC'], {
      description:
        'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
      default: undefined,
    }),
    spectatorType: t.UnionEnum(['NONE', 'LOBBYONLY', 'ALL'], {
      description:
        'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
      default: undefined,
    }),
    enoughPlayers: t.Boolean({
      description: 'Checks if allowed participants are enough to make full teams.',
    }),
  },
  { title: 'TournamentCodeParametersV5' },
)

export const TournamentV5TournamentCodeV5DTOSchema = t.Object(
  {
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The tournament code's ID.",
    }),
    providerId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The provider's ID.",
    }),
    tournamentId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The tournament's ID.",
    }),
    code: t.String({ description: 'The tournament code.' }),
    region: t.UnionEnum(
      [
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
      ],
      {
        description:
          "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)",
        default: undefined,
      },
    ),
    map: t.String({ description: 'The game map for the tournament code game' }),
    teamSize: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The team size for the tournament code game.',
    }),
    spectators: t.String({ description: 'The spectator mode for the tournament code game.' }),
    pickType: t.String({ description: 'The pick mode for tournament code game.' }),
    lobbyName: t.String({ description: 'The lobby name for the tournament code game.' }),
    password: t.String({ description: 'The password for the tournament code game.' }),
    metaData: t.String({ description: 'The metadata for tournament code.' }),
    participants: t.Array(t.String(), {
      description: 'The puuids of the participants (Encrypted)',
    }),
  },
  { title: 'TournamentCodeV5DTO' },
)

export const TournamentV5TournamentCodeUpdateParametersV5Schema = t.Object(
  {
    allowedParticipants: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
      }),
    ),
    pickType: t.UnionEnum(['BLIND_PICK', 'DRAFT_MODE', 'ALL_RANDOM', 'TOURNAMENT_DRAFT'], {
      description:
        'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
      default: undefined,
    }),
    mapType: t.UnionEnum(['SUMMONERS_RIFT', 'HOWLING_ABYSS'], {
      description: 'The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)',
      default: undefined,
    }),
    spectatorType: t.UnionEnum(['NONE', 'LOBBYONLY', 'ALL'], {
      description: 'The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
      default: undefined,
    }),
  },
  { title: 'TournamentCodeUpdateParametersV5' },
)

export const TournamentV5TournamentTeamV5Schema = t.Object(
  { puuid: t.String({ description: 'Player Unique UUID (Encrypted)' }) },
  { title: 'TournamentTeamV5' },
)

export const TournamentV5TournamentGamesV5Schema = t.Object(
  {
    startTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    winningTeam: t.Array(TournamentV5TournamentTeamV5Schema),
    losingTeam: t.Array(TournamentV5TournamentTeamV5Schema),
    shortCode: t.String({ description: 'Tournament Code' }),
    metaData: t.Optional(t.String({ description: 'Metadata for the TournamentCode' })),
    gameId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    gameName: t.String(),
    gameType: t.String(),
    gameMap: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Game Map ID',
    }),
    gameMode: t.String(),
    region: t.String({ description: 'Region of the game' }),
  },
  { title: 'TournamentGamesV5' },
)

export const TournamentV5LobbyEventV5DTOSchema = t.Object(
  {
    timestamp: t.String({ description: 'Timestamp from the event' }),
    eventType: t.String({ description: 'The type of event that was triggered' }),
    puuid: t.String({ description: 'The puuid that triggered the event (Encrypted)' }),
  },
  { title: 'LobbyEventV5DTO' },
)

export const TournamentV5LobbyEventV5DTOWrapperSchema = t.Object(
  { eventList: t.Array(TournamentV5LobbyEventV5DTOSchema) },
  { title: 'LobbyEventV5DTOWrapper' },
)

export const TournamentV5ProviderRegistrationParametersV5Schema = t.Object(
  {
    region: t.UnionEnum(
      [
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
      ],
      {
        description:
          'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)',
        default: undefined,
      },
    ),
    url: t.String({
      description:
        "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
    }),
  },
  { title: 'ProviderRegistrationParametersV5' },
)

export const TournamentV5TournamentRegistrationParametersV5Schema = t.Object(
  {
    providerId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The provider ID to specify the regional registered provider data to associate this tournament.',
    }),
    name: t.Optional(t.String({ description: 'The optional name of the tournament.' })),
  },
  { title: 'TournamentRegistrationParametersV5' },
)

export const ValConsoleMatchV1MatchInfoDtoSchema = t.Object(
  {
    matchId: t.String(),
    mapId: t.String(),
    gameLengthMillis: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    gameStartMillis: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    provisioningFlowId: t.String(),
    isCompleted: t.Boolean(),
    customGameName: t.String(),
    queueId: t.String(),
    gameMode: t.String(),
    isRanked: t.Boolean(),
    seasonId: t.String(),
  },
  { title: 'MatchInfoDto' },
)

export const ValConsoleMatchV1AbilityCastsDtoSchema = t.Object(
  {
    grenadeCasts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ability1Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ability2Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ultimateCasts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'AbilityCastsDto' },
)

export const ValConsoleMatchV1PlayerStatsDtoSchema = t.Object(
  {
    score: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    roundsPlayed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    kills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    deaths: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    assists: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    playtimeMillis: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    abilityCasts: t.Optional(ValConsoleMatchV1AbilityCastsDtoSchema),
  },
  { title: 'PlayerStatsDto' },
)

export const ValConsoleMatchV1PlayerDtoSchema = t.Object(
  {
    puuid: t.String(),
    gameName: t.String(),
    tagLine: t.String(),
    teamId: t.String(),
    partyId: t.String(),
    characterId: t.Optional(t.String()),
    stats: t.Optional(ValConsoleMatchV1PlayerStatsDtoSchema),
    competitiveTier: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    playerCard: t.String(),
    playerTitle: t.String(),
  },
  { title: 'PlayerDto' },
)

export const ValConsoleMatchV1CoachDtoSchema = t.Object(
  { puuid: t.String(), teamId: t.String() },
  { title: 'CoachDto' },
)

export const ValConsoleMatchV1TeamDtoSchema = t.Object(
  {
    teamId: t.String({
      description:
        'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
    }),
    won: t.Boolean(),
    roundsPlayed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    roundsWon: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    numPoints: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Team points scored. Number of kills in deathmatch.',
    }),
  },
  { title: 'TeamDto' },
)

export const ValConsoleMatchV1LocationDtoSchema = t.Object(
  {
    x: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    y: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'LocationDto' },
)

export const ValConsoleMatchV1PlayerLocationsDtoSchema = t.Object(
  {
    puuid: t.String(),
    viewRadians: t.Number({ format: 'float' }),
    location: ValConsoleMatchV1LocationDtoSchema,
  },
  { title: 'PlayerLocationsDto' },
)

export const ValConsoleMatchV1FinishingDamageDtoSchema = t.Object(
  { damageType: t.String(), damageItem: t.String(), isSecondaryFireMode: t.Boolean() },
  { title: 'FinishingDamageDto' },
)

export const ValConsoleMatchV1KillDtoSchema = t.Object(
  {
    timeSinceGameStartMillis: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    timeSinceRoundStartMillis: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    killer: t.String({ description: 'PUUID' }),
    victim: t.String({ description: 'PUUID' }),
    victimLocation: ValConsoleMatchV1LocationDtoSchema,
    assistants: t.Array(t.String(), { description: 'List of PUUIDs' }),
    playerLocations: t.Array(ValConsoleMatchV1PlayerLocationsDtoSchema),
    finishingDamage: ValConsoleMatchV1FinishingDamageDtoSchema,
  },
  { title: 'KillDto' },
)

export const ValConsoleMatchV1DamageDtoSchema = t.Object(
  {
    receiver: t.String({ description: 'PUUID' }),
    damage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    legshots: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    bodyshots: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    headshots: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'DamageDto' },
)

export const ValConsoleMatchV1EconomyDtoSchema = t.Object(
  {
    loadoutValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    weapon: t.String(),
    armor: t.String(),
    remaining: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    spent: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'EconomyDto' },
)

export const ValConsoleMatchV1AbilityDtoSchema = t.Object(
  {
    grenadeEffects: t.Optional(t.String()),
    ability1Effects: t.Optional(t.String()),
    ability2Effects: t.Optional(t.String()),
    ultimateEffects: t.Optional(t.String()),
  },
  { title: 'AbilityDto' },
)

export const ValConsoleMatchV1PlayerRoundStatsDtoSchema = t.Object(
  {
    puuid: t.String(),
    kills: t.Array(ValConsoleMatchV1KillDtoSchema),
    damage: t.Array(ValConsoleMatchV1DamageDtoSchema),
    score: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    economy: ValConsoleMatchV1EconomyDtoSchema,
    ability: ValConsoleMatchV1AbilityDtoSchema,
  },
  { title: 'PlayerRoundStatsDto' },
)

export const ValConsoleMatchV1RoundResultDtoSchema = t.Object(
  {
    roundNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    roundResult: t.String(),
    roundCeremony: t.String(),
    winningTeam: t.String(),
    bombPlanter: t.Optional(t.String({ description: 'PUUID of player' })),
    bombDefuser: t.Optional(t.String({ description: 'PUUID of player' })),
    plantRoundTime: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    plantPlayerLocations: t.Optional(t.Array(ValConsoleMatchV1PlayerLocationsDtoSchema)),
    plantLocation: ValConsoleMatchV1LocationDtoSchema,
    plantSite: t.String(),
    defuseRoundTime: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    defusePlayerLocations: t.Optional(t.Array(ValConsoleMatchV1PlayerLocationsDtoSchema)),
    defuseLocation: ValConsoleMatchV1LocationDtoSchema,
    playerStats: t.Array(ValConsoleMatchV1PlayerRoundStatsDtoSchema),
    roundResultCode: t.String(),
  },
  { title: 'RoundResultDto' },
)

export const ValConsoleMatchV1MatchDtoSchema = t.Object(
  {
    matchInfo: ValConsoleMatchV1MatchInfoDtoSchema,
    players: t.Array(ValConsoleMatchV1PlayerDtoSchema),
    coaches: t.Array(ValConsoleMatchV1CoachDtoSchema),
    teams: t.Optional(t.Array(ValConsoleMatchV1TeamDtoSchema)),
    roundResults: t.Optional(t.Array(ValConsoleMatchV1RoundResultDtoSchema)),
  },
  { title: 'MatchDto' },
)

export const ValConsoleMatchV1MatchlistEntryDtoSchema = t.Object(
  {
    matchId: t.String(),
    gameStartTimeMillis: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    queueId: t.String(),
  },
  { title: 'MatchlistEntryDto' },
)

export const ValConsoleMatchV1MatchlistDtoSchema = t.Object(
  { puuid: t.String(), history: t.Array(ValConsoleMatchV1MatchlistEntryDtoSchema) },
  { title: 'MatchlistDto' },
)

export const ValConsoleMatchV1RecentMatchesDtoSchema = t.Object(
  {
    currentTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    matchIds: t.Array(t.String(), { description: 'A list of recent match ids.' }),
  },
  { title: 'RecentMatchesDto' },
)

export const ValConsoleRankedV1PlayerDtoSchema = t.Object(
  {
    puuid: t.Optional(
      t.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    gameName: t.Optional(
      t.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    tagLine: t.Optional(
      t.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    leaderboardRank: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    rankedRating: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    numberOfWins: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { title: 'PlayerDto' },
)

export const ValConsoleRankedV1TierDtoSchema = t.Object(
  {},
  { title: 'TierDto', description: 'UNKNOWN TYPE.' },
)

export const ValConsoleRankedV1LeaderboardDtoSchema = t.Object(
  {
    actId: t.String({
      description:
        'The act id for the given leaderboard. Act ids can be found using the val-content API.',
    }),
    totalPlayers: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of players in the leaderboard.',
    }),
    query: t.Optional(t.String()),
    shard: t.String({ description: 'The shard for the given leaderboard.' }),
    players: t.Array(ValConsoleRankedV1PlayerDtoSchema),
    tierDetails: t.Optional(t.Array(ValConsoleRankedV1TierDtoSchema)),
  },
  { title: 'LeaderboardDto' },
)

export const ValContentV1LocalizedNamesDtoSchema = t.Object(
  {
    'ar-AE': t.String(),
    'de-DE': t.String(),
    'en-GB': t.Optional(t.String()),
    'en-US': t.String(),
    'es-ES': t.String(),
    'es-MX': t.String(),
    'fr-FR': t.String(),
    'id-ID': t.String(),
    'it-IT': t.String(),
    'ja-JP': t.String(),
    'ko-KR': t.String(),
    'pl-PL': t.String(),
    'pt-BR': t.String(),
    'ru-RU': t.String(),
    'th-TH': t.String(),
    'tr-TR': t.String(),
    'vi-VN': t.String(),
    'zh-CN': t.String(),
    'zh-TW': t.String(),
  },
  { title: 'LocalizedNamesDto' },
)

export const ValContentV1ContentItemDtoSchema = t.Object(
  {
    name: t.String(),
    localizedNames: t.Optional(ValContentV1LocalizedNamesDtoSchema),
    id: t.String(),
    assetName: t.String(),
    assetPath: t.Optional(
      t.String({
        description:
          'This field is only included for maps and game modes. These values are used in the match response.',
      }),
    ),
  },
  { title: 'ContentItemDto' },
)

export const ValContentV1ActDtoSchema = t.Object(
  {
    name: t.String(),
    localizedNames: t.Optional(ValContentV1LocalizedNamesDtoSchema),
    id: t.String(),
    isActive: t.Boolean(),
    parentId: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  { title: 'ActDto' },
)

export const ValContentV1ContentDtoSchema = t.Object(
  {
    version: t.String(),
    characters: t.Array(ValContentV1ContentItemDtoSchema),
    maps: t.Array(ValContentV1ContentItemDtoSchema),
    chromas: t.Array(ValContentV1ContentItemDtoSchema),
    skins: t.Array(ValContentV1ContentItemDtoSchema),
    skinLevels: t.Array(ValContentV1ContentItemDtoSchema),
    equips: t.Array(ValContentV1ContentItemDtoSchema),
    gameModes: t.Array(ValContentV1ContentItemDtoSchema),
    sprays: t.Array(ValContentV1ContentItemDtoSchema),
    sprayLevels: t.Array(ValContentV1ContentItemDtoSchema),
    charms: t.Array(ValContentV1ContentItemDtoSchema),
    charmLevels: t.Array(ValContentV1ContentItemDtoSchema),
    playerCards: t.Array(ValContentV1ContentItemDtoSchema),
    playerTitles: t.Array(ValContentV1ContentItemDtoSchema),
    acts: t.Array(ValContentV1ActDtoSchema),
    ceremonies: t.Optional(t.Array(ValContentV1ContentItemDtoSchema)),
    totems: t.Optional(t.Array(ValContentV1ContentItemDtoSchema)),
  },
  { title: 'ContentDto' },
)

export const ValMatchV1MatchInfoDtoSchema = t.Object(
  {
    matchId: t.String(),
    mapId: t.String(),
    gameVersion: t.String(),
    gameLengthMillis: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    region: t.String(),
    gameStartMillis: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    provisioningFlowId: t.String(),
    isCompleted: t.Boolean(),
    customGameName: t.String(),
    queueId: t.String(),
    gameMode: t.String(),
    isRanked: t.Boolean(),
    seasonId: t.String(),
    premierMatchInfo: t.Object({}),
  },
  { title: 'MatchInfoDto' },
)

export const ValMatchV1AbilityCastsDtoSchema = t.Object(
  {
    grenadeCasts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ability1Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ability2Casts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ultimateCasts: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'AbilityCastsDto' },
)

export const ValMatchV1PlayerStatsDtoSchema = t.Object(
  {
    score: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    roundsPlayed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    kills: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    deaths: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    assists: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    playtimeMillis: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    abilityCasts: t.Optional(ValMatchV1AbilityCastsDtoSchema),
  },
  { title: 'PlayerStatsDto' },
)

export const ValMatchV1PlayerDtoSchema = t.Object(
  {
    puuid: t.String(),
    gameName: t.String(),
    tagLine: t.String(),
    teamId: t.String(),
    partyId: t.String(),
    characterId: t.Optional(t.String()),
    stats: t.Optional(ValMatchV1PlayerStatsDtoSchema),
    competitiveTier: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    isObserver: t.Boolean(),
    playerCard: t.String(),
    playerTitle: t.String(),
    accountLevel: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'PlayerDto' },
)

export const ValMatchV1CoachDtoSchema = t.Object(
  { puuid: t.String(), teamId: t.String() },
  { title: 'CoachDto' },
)

export const ValMatchV1TeamDtoSchema = t.Object(
  {
    teamId: t.String({
      description:
        'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
    }),
    won: t.Boolean(),
    roundsPlayed: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    roundsWon: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    numPoints: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Team points scored. Number of kills in deathmatch.',
    }),
  },
  { title: 'TeamDto' },
)

export const ValMatchV1LocationDtoSchema = t.Object(
  {
    x: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    y: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'LocationDto' },
)

export const ValMatchV1PlayerLocationsDtoSchema = t.Object(
  {
    puuid: t.String(),
    viewRadians: t.Number({ format: 'float' }),
    location: ValMatchV1LocationDtoSchema,
  },
  { title: 'PlayerLocationsDto' },
)

export const ValMatchV1FinishingDamageDtoSchema = t.Object(
  { damageType: t.String(), damageItem: t.String(), isSecondaryFireMode: t.Boolean() },
  { title: 'FinishingDamageDto' },
)

export const ValMatchV1KillDtoSchema = t.Object(
  {
    timeSinceGameStartMillis: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    timeSinceRoundStartMillis: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    killer: t.String({ description: 'PUUID' }),
    victim: t.String({ description: 'PUUID' }),
    victimLocation: ValMatchV1LocationDtoSchema,
    assistants: t.Array(t.String(), { description: 'List of PUUIDs' }),
    playerLocations: t.Array(ValMatchV1PlayerLocationsDtoSchema),
    finishingDamage: ValMatchV1FinishingDamageDtoSchema,
  },
  { title: 'KillDto' },
)

export const ValMatchV1DamageDtoSchema = t.Object(
  {
    receiver: t.String({ description: 'PUUID' }),
    damage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    legshots: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    bodyshots: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    headshots: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'DamageDto' },
)

export const ValMatchV1EconomyDtoSchema = t.Object(
  {
    loadoutValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    weapon: t.String(),
    armor: t.String(),
    remaining: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    spent: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'EconomyDto' },
)

export const ValMatchV1AbilityDtoSchema = t.Object(
  {
    grenadeEffects: t.Optional(t.String()),
    ability1Effects: t.Optional(t.String()),
    ability2Effects: t.Optional(t.String()),
    ultimateEffects: t.Optional(t.String()),
  },
  { title: 'AbilityDto' },
)

export const ValMatchV1PlayerRoundStatsDtoSchema = t.Object(
  {
    puuid: t.String(),
    kills: t.Array(ValMatchV1KillDtoSchema),
    damage: t.Array(ValMatchV1DamageDtoSchema),
    score: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    economy: ValMatchV1EconomyDtoSchema,
    ability: ValMatchV1AbilityDtoSchema,
  },
  { title: 'PlayerRoundStatsDto' },
)

export const ValMatchV1RoundResultDtoSchema = t.Object(
  {
    roundNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    roundResult: t.String(),
    roundCeremony: t.String(),
    winningTeam: t.String(),
    winningTeamRole: t.String(),
    bombPlanter: t.Optional(t.String({ description: 'PUUID of player' })),
    bombDefuser: t.Optional(t.String({ description: 'PUUID of player' })),
    plantRoundTime: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    plantPlayerLocations: t.Optional(t.Array(ValMatchV1PlayerLocationsDtoSchema)),
    plantLocation: ValMatchV1LocationDtoSchema,
    plantSite: t.String(),
    defuseRoundTime: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    defusePlayerLocations: t.Optional(t.Array(ValMatchV1PlayerLocationsDtoSchema)),
    defuseLocation: ValMatchV1LocationDtoSchema,
    playerStats: t.Array(ValMatchV1PlayerRoundStatsDtoSchema),
    roundResultCode: t.String(),
  },
  { title: 'RoundResultDto' },
)

export const ValMatchV1MatchDtoSchema = t.Object(
  {
    matchInfo: ValMatchV1MatchInfoDtoSchema,
    players: t.Array(ValMatchV1PlayerDtoSchema),
    coaches: t.Array(ValMatchV1CoachDtoSchema),
    teams: t.Optional(t.Array(ValMatchV1TeamDtoSchema)),
    roundResults: t.Optional(t.Array(ValMatchV1RoundResultDtoSchema)),
  },
  { title: 'MatchDto' },
)

export const ValMatchV1MatchlistEntryDtoSchema = t.Object(
  {
    matchId: t.String(),
    gameStartTimeMillis: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    queueId: t.String(),
  },
  { title: 'MatchlistEntryDto' },
)

export const ValMatchV1MatchlistDtoSchema = t.Object(
  { puuid: t.String(), history: t.Array(ValMatchV1MatchlistEntryDtoSchema) },
  { title: 'MatchlistDto' },
)

export const ValMatchV1RecentMatchesDtoSchema = t.Object(
  {
    currentTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    matchIds: t.Array(t.String(), { description: 'A list of recent match ids.' }),
  },
  { title: 'RecentMatchesDto' },
)

export const ValRankedV1PlayerDtoSchema = t.Object(
  {
    puuid: t.Optional(
      t.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    gameName: t.Optional(
      t.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    tagLine: t.Optional(
      t.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    leaderboardRank: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    rankedRating: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    numberOfWins: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    competitiveTier: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    prefix: t.Optional(t.String()),
    premierRosterType: t.String(),
  },
  { title: 'PlayerDto' },
)

export const ValRankedV1TierDetailDtoSchema = t.Object(
  {
    rankedRatingThreshold: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    startingPage: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    startingIndex: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { title: 'TierDetailDto' },
)

export const ValRankedV1LeaderboardDtoSchema = t.Object(
  {
    shard: t.String({ description: 'The shard for the given leaderboard.' }),
    actId: t.String({
      description:
        'The act id for the given leaderboard. Act ids can be found using the val-content API.',
    }),
    totalPlayers: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of players in the leaderboard.',
    }),
    players: t.Array(ValRankedV1PlayerDtoSchema),
    immortalStartingPage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    immortalStartingIndex: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    topTierRRThreshold: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    tierDetails: t.Optional(t.Record(t.String(), ValRankedV1TierDetailDtoSchema)),
    startIndex: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
  },
  { title: 'LeaderboardDto' },
)

export const ValStatusV1ContentDtoSchema = t.Object(
  { locale: t.String(), content: t.String() },
  { title: 'ContentDto' },
)

export const ValStatusV1UpdateDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    author: t.String(),
    publish: t.Boolean(),
    publish_locations: t.Array(
      t.UnionEnum(['riotclient', 'riotstatus', 'game'], { default: undefined }),
      { description: '(Legal values: riotclient, riotstatus, game)' },
    ),
    translations: t.Array(ValStatusV1ContentDtoSchema),
    created_at: t.String(),
    updated_at: t.String(),
  },
  { title: 'UpdateDto' },
)

export const ValStatusV1StatusDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    maintenance_status: t.UnionEnum(['scheduled', 'in_progress', 'complete'], {
      description: '(Legal values:  scheduled,  in_progress,  complete)',
      default: undefined,
    }),
    incident_severity: t.UnionEnum(['info', 'warning', 'critical'], {
      description: '(Legal values:  info,  warning,  critical)',
      default: undefined,
    }),
    titles: t.Array(ValStatusV1ContentDtoSchema),
    updates: t.Array(ValStatusV1UpdateDtoSchema),
    created_at: t.String(),
    archive_at: t.String(),
    updated_at: t.String(),
    platforms: t.Array(
      t.UnionEnum(['windows', 'macos', 'android', 'ios', 'ps4', 'xbone', 'switch'], {
        default: undefined,
      }),
      { description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' },
    ),
  },
  { title: 'StatusDto' },
)

export const ValStatusV1PlatformDataDtoSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    locales: t.Array(t.String()),
    maintenances: t.Array(ValStatusV1StatusDtoSchema),
    incidents: t.Array(ValStatusV1StatusDtoSchema),
  },
  { title: 'PlatformDataDto' },
)

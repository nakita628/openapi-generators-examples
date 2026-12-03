import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Object({
        status_code: Type.Optional(Type.Integer()),
        message: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const AccountV1AccountDtoSchema = Type.Object(
  {
    puuid: Type.String({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
    gameName: Type.Optional(
      Type.String({
        description:
          "This field may be excluded from the response if the account doesn't have a gameName.",
      }),
    ),
    tagLine: Type.Optional(
      Type.String({
        description:
          "This field may be excluded from the response if the account doesn't have a tagLine.",
      }),
    ),
  },
  { ref: 'account-v1.AccountDto' },
)

export type AccountV1AccountDto = Static<typeof AccountV1AccountDtoSchema>

export const AccountV1AccountRegionDTOSchema = Type.Object(
  {
    puuid: Type.String({
      description: 'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
    }),
    game: Type.String({ description: 'Game to lookup active region' }),
    region: Type.String({ description: 'Player active region' }),
  },
  { ref: 'account-v1.AccountRegionDTO', description: 'Account region' },
)

export type AccountV1AccountRegionDTO = Static<typeof AccountV1AccountRegionDTOSchema>

export const AccountV1ActiveShardDtoSchema = Type.Object(
  { puuid: Type.String(), game: Type.String(), activeShard: Type.String() },
  { ref: 'account-v1.ActiveShardDto' },
)

export type AccountV1ActiveShardDto = Static<typeof AccountV1ActiveShardDtoSchema>

export const ChampionMasteryV4RewardConfigDtoSchema = Type.Object(
  {
    rewardValue: Type.String({ description: 'Reward value' }),
    rewardType: Type.String({ description: 'Reward type' }),
    maximumReward: Type.Integer({ description: 'Maximun reward' }),
  },
  {
    ref: 'champion-mastery-v4.RewardConfigDto',
    description: 'This object contains required reward config information.',
  },
)

export type ChampionMasteryV4RewardConfigDto = Static<typeof ChampionMasteryV4RewardConfigDtoSchema>

export const ChampionMasteryV4NextSeasonMilestonesDtoSchema = Type.Object(
  {
    requireGradeCounts: Type.Record(Type.String(), Type.Integer()),
    rewardMarks: Type.Integer({ description: 'Reward marks.' }),
    bonus: Type.Boolean({ description: 'Bonus.' }),
    rewardConfig: Type.Optional(ChampionMasteryV4RewardConfigDtoSchema),
    totalGamesRequires: Type.Integer(),
  },
  {
    ref: 'champion-mastery-v4.NextSeasonMilestonesDto',
    description: 'This object contains required next season milestone information.',
  },
)

export type ChampionMasteryV4NextSeasonMilestonesDto = Static<
  typeof ChampionMasteryV4NextSeasonMilestonesDtoSchema
>

export const ChampionMasteryV4ChampionMasteryDtoSchema = Type.Object(
  {
    puuid: Type.String({
      description: 'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
    }),
    championPointsUntilNextLevel: Type.Integer({
      description:
        'Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion.',
    }),
    chestGranted: Type.Optional(
      Type.Boolean({ description: 'Is chest granted for this champion or not in current season.' }),
    ),
    championId: Type.Integer({ description: 'Champion ID for this entry.' }),
    lastPlayTime: Type.Integer({
      description:
        'Last time this champion was played by this player - in Unix milliseconds time format.',
    }),
    championLevel: Type.Integer({
      description: 'Champion level for specified player and champion combination.',
    }),
    championPoints: Type.Integer({
      description:
        'Total number of champion points for this player and champion combination - they are used to determine championLevel.',
    }),
    championPointsSinceLastLevel: Type.Integer({
      description: 'Number of points earned since current level has been achieved.',
    }),
    markRequiredForNextLevel: Type.Integer(),
    championSeasonMilestone: Type.Integer(),
    nextSeasonMilestone: ChampionMasteryV4NextSeasonMilestonesDtoSchema,
    tokensEarned: Type.Integer({
      description:
        'The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0.',
    }),
    milestoneGrades: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'champion-mastery-v4.ChampionMasteryDto',
    description:
      'This object contains single Champion Mastery information for player and champion combination.',
  },
)

export type ChampionMasteryV4ChampionMasteryDto = Static<
  typeof ChampionMasteryV4ChampionMasteryDtoSchema
>

export const ChampionV3ChampionInfoSchema = Type.Object(
  { newplayer: Type.Array(Type.Integer()), sr: Type.Array(Type.Integer()) },
  { ref: 'champion-v3.ChampionInfo' },
)

export type ChampionV3ChampionInfo = Static<typeof ChampionV3ChampionInfoSchema>

export const ChampionV3ArraySchema = Type.Object(
  {},
  { ref: 'champion-v3.array', description: 'UNKNOWN TYPE.' },
)

export type ChampionV3Array = Static<typeof ChampionV3ArraySchema>

export const ClashV1PlayerDtoSchema = Type.Object(
  {
    puuid: Type.String(),
    teamId: Type.Optional(Type.String()),
    position: Type.Union(
      [
        Type.Literal('UNSELECTED'),
        Type.Literal('FILL'),
        Type.Literal('TOP'),
        Type.Literal('JUNGLE'),
        Type.Literal('MIDDLE'),
        Type.Literal('BOTTOM'),
        Type.Literal('UTILITY'),
      ],
      {
        description:
          '(Legal values:  UNSELECTED,  FILL,  TOP,  JUNGLE,  MIDDLE,  BOTTOM,  UTILITY)',
      },
    ),
    role: Type.Union([Type.Literal('CAPTAIN'), Type.Literal('MEMBER')], {
      description: '(Legal values:  CAPTAIN,  MEMBER)',
    }),
  },
  { ref: 'clash-v1.PlayerDto' },
)

export type ClashV1PlayerDto = Static<typeof ClashV1PlayerDtoSchema>

export const ClashV1TeamDtoSchema = Type.Object(
  {
    id: Type.String(),
    tournamentId: Type.Integer(),
    name: Type.String(),
    iconId: Type.Integer(),
    tier: Type.Integer(),
    captain: Type.String({ description: 'Summoner ID of the team captain.' }),
    abbreviation: Type.String(),
    players: Type.Array(ClashV1PlayerDtoSchema, { description: 'Team members.' }),
  },
  { ref: 'clash-v1.TeamDto' },
)

export type ClashV1TeamDto = Static<typeof ClashV1TeamDtoSchema>

export const ClashV1TournamentPhaseDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    registrationTime: Type.Integer(),
    startTime: Type.Integer(),
    cancelled: Type.Boolean(),
  },
  { ref: 'clash-v1.TournamentPhaseDto' },
)

export type ClashV1TournamentPhaseDto = Static<typeof ClashV1TournamentPhaseDtoSchema>

export const ClashV1TournamentDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    themeId: Type.Integer(),
    nameKey: Type.String(),
    nameKeySecondary: Type.String(),
    schedule: Type.Array(ClashV1TournamentPhaseDtoSchema, { description: 'Tournament phase.' }),
  },
  { ref: 'clash-v1.TournamentDto' },
)

export type ClashV1TournamentDto = Static<typeof ClashV1TournamentDtoSchema>

export const LeagueExpV4MiniSeriesDTOSchema = Type.Object(
  { losses: Type.Integer(), progress: Type.String(), target: Type.Integer(), wins: Type.Integer() },
  { ref: 'league-exp-v4.MiniSeriesDTO' },
)

export type LeagueExpV4MiniSeriesDTO = Static<typeof LeagueExpV4MiniSeriesDTOSchema>

export const LeagueExpV4LeagueEntryDTOSchema = Type.Object(
  {
    leagueId: Type.Optional(Type.String()),
    summonerId: Type.Optional(Type.String({ description: "Player's summonerId (Encrypted)" })),
    puuid: Type.String({ description: "Player's encrypted puuid." }),
    queueType: Type.String(),
    tier: Type.String(),
    rank: Type.String({ description: "The player's division within a tier." }),
    leaguePoints: Type.Integer(),
    wins: Type.Integer({
      description: 'Winning team on Summoners Rift. First placement in Teamfight Tactics.',
    }),
    losses: Type.Integer({
      description:
        'Losing team on Summoners Rift. Second through eighth placement in Teamfight Tactics.',
    }),
    hotStreak: Type.Boolean(),
    veteran: Type.Boolean(),
    freshBlood: Type.Boolean(),
    inactive: Type.Boolean(),
    miniSeries: Type.Optional(LeagueExpV4MiniSeriesDTOSchema),
  },
  { ref: 'league-exp-v4.LeagueEntryDTO' },
)

export type LeagueExpV4LeagueEntryDTO = Static<typeof LeagueExpV4LeagueEntryDTOSchema>

export const LeagueV4MiniSeriesDTOSchema = Type.Object(
  { losses: Type.Integer(), progress: Type.String(), target: Type.Integer(), wins: Type.Integer() },
  { ref: 'league-v4.MiniSeriesDTO' },
)

export type LeagueV4MiniSeriesDTO = Static<typeof LeagueV4MiniSeriesDTOSchema>

export const LeagueV4LeagueItemDTOSchema = Type.Object(
  {
    freshBlood: Type.Boolean(),
    wins: Type.Integer({ description: 'Winning team on Summoners Rift.' }),
    miniSeries: Type.Optional(LeagueV4MiniSeriesDTOSchema),
    inactive: Type.Boolean(),
    veteran: Type.Boolean(),
    hotStreak: Type.Boolean(),
    rank: Type.String(),
    leaguePoints: Type.Integer(),
    losses: Type.Integer({ description: 'Losing team on Summoners Rift.' }),
    puuid: Type.String({ description: "Player's encrypted puuid." }),
    summonerId: Type.Optional(
      Type.String({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      }),
    ),
  },
  { ref: 'league-v4.LeagueItemDTO' },
)

export type LeagueV4LeagueItemDTO = Static<typeof LeagueV4LeagueItemDTOSchema>

export const LeagueV4LeagueListDTOSchema = Type.Object(
  {
    leagueId: Type.Optional(Type.String()),
    entries: Type.Array(LeagueV4LeagueItemDTOSchema),
    tier: Type.String(),
    name: Type.Optional(Type.String()),
    queue: Type.Optional(Type.String()),
  },
  { ref: 'league-v4.LeagueListDTO' },
)

export type LeagueV4LeagueListDTO = Static<typeof LeagueV4LeagueListDTOSchema>

export const LeagueV4LeagueEntryDTOSchema = Type.Object(
  {
    leagueId: Type.Optional(Type.String()),
    puuid: Type.String({ description: "Player's encrypted puuid." }),
    queueType: Type.String(),
    tier: Type.Optional(Type.String()),
    rank: Type.Optional(Type.String({ description: "The player's division within a tier." })),
    leaguePoints: Type.Integer(),
    wins: Type.Integer({ description: 'Winning team on Summoners Rift.' }),
    losses: Type.Integer({ description: 'Losing team on Summoners Rift.' }),
    hotStreak: Type.Boolean(),
    veteran: Type.Boolean(),
    freshBlood: Type.Boolean(),
    inactive: Type.Boolean(),
    miniSeries: Type.Optional(LeagueV4MiniSeriesDTOSchema),
    summonerId: Type.Optional(
      Type.String({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      }),
    ),
  },
  { ref: 'league-v4.LeagueEntryDTO' },
)

export type LeagueV4LeagueEntryDTO = Static<typeof LeagueV4LeagueEntryDTOSchema>

export const LolChallengesV1ChallengeConfigInfoDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    localizedNames: Type.Record(Type.String(), Type.Record(Type.String(), Type.String())),
    state: Type.Union(
      [
        Type.Literal('DISABLED'),
        Type.Literal('HIDDEN'),
        Type.Literal('ENABLED'),
        Type.Literal('ARCHIVED'),
      ],
      {
        description:
          'DISABLED - not visible and not calculated, HIDDEN - not visible, but calculated, ENABLED - visible and calculated, ARCHIVED - visible, but not calculated',
      },
    ),
    tracking: Type.Optional(
      Type.Union([Type.Literal('LIFETIME'), Type.Literal('SEASON')], {
        description:
          'LIFETIME - stats are incremented without reset, SEASON - stats are accumulated by season and reset at the beginning of new season',
      }),
    ),
    startTimestamp: Type.Optional(Type.Integer()),
    endTimestamp: Type.Optional(Type.Integer()),
    leaderboard: Type.Boolean(),
    thresholds: Type.Record(Type.String(), Type.Number()),
  },
  { ref: 'lol-challenges-v1.ChallengeConfigInfoDto' },
)

export type LolChallengesV1ChallengeConfigInfoDto = Static<
  typeof LolChallengesV1ChallengeConfigInfoDtoSchema
>

export const LolChallengesV1StateSchema = Type.Object(
  {},
  {
    ref: 'lol-challenges-v1.State',
    description:
      'DISABLED - not visible and not calculated,\nHIDDEN - not visible, but calculated,\nENABLED - visible and calculated,\nARCHIVED - visible, but not calculated',
  },
)

export type LolChallengesV1State = Static<typeof LolChallengesV1StateSchema>

export const LolChallengesV1TrackingSchema = Type.Object(
  {},
  {
    ref: 'lol-challenges-v1.Tracking',
    description:
      'LIFETIME - stats are incremented without reset,\nSEASON - stats are accumulated by season and reset at the beginning of new season',
  },
)

export type LolChallengesV1Tracking = Static<typeof LolChallengesV1TrackingSchema>

export const LolChallengesV1ApexPlayerInfoDtoSchema = Type.Object(
  { puuid: Type.String(), value: Type.Number(), position: Type.Integer() },
  { ref: 'lol-challenges-v1.ApexPlayerInfoDto' },
)

export type LolChallengesV1ApexPlayerInfoDto = Static<typeof LolChallengesV1ApexPlayerInfoDtoSchema>

export const LolChallengesV1LevelSchema = Type.Object(
  {},
  {
    ref: 'lol-challenges-v1.Level',
    description:
      '0 NONE,\n1 IRON,\n2 BRONZE,\n3 SILVER,\n4 GOLD,\n5 PLATINUM,\n6 DIAMOND,\n7 MASTER,\n8 GRANDMASTER,\n9 CHALLENGER',
  },
)

export type LolChallengesV1Level = Static<typeof LolChallengesV1LevelSchema>

export const LolChallengesV1ChallengeInfoDtoSchema = Type.Object(
  {
    percentile: Type.Number(),
    playersInLevel: Type.Optional(Type.Integer()),
    achievedTime: Type.Optional(Type.Integer()),
    value: Type.Number(),
    challengeId: Type.Integer(),
    level: Type.Union(
      [
        Type.Literal('NONE'),
        Type.Literal('IRON'),
        Type.Literal('BRONZE'),
        Type.Literal('SILVER'),
        Type.Literal('GOLD'),
        Type.Literal('PLATINUM'),
        Type.Literal('DIAMOND'),
        Type.Literal('MASTER'),
        Type.Literal('GRANDMASTER'),
        Type.Literal('CHALLENGER'),
        Type.Literal('HIGHEST_NOT_LEADERBOARD_ONLY'),
        Type.Literal('HIGHEST'),
        Type.Literal('LOWEST'),
      ],
      {
        description:
          '(Legal values:  NONE,  IRON,  BRONZE,  SILVER,  GOLD,  PLATINUM,  DIAMOND,  MASTER,  GRANDMASTER,  CHALLENGER,  HIGHEST_NOT_LEADERBOARD_ONLY,  HIGHEST,  LOWEST)',
      },
    ),
    position: Type.Optional(Type.Integer()),
  },
  { ref: 'lol-challenges-v1.ChallengeInfoDto' },
)

export type LolChallengesV1ChallengeInfoDto = Static<typeof LolChallengesV1ChallengeInfoDtoSchema>

export const LolChallengesV1PlayerClientPreferencesDtoSchema = Type.Object(
  {
    bannerAccent: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    challengeIds: Type.Optional(Type.Array(Type.Integer())),
    crestBorder: Type.Optional(Type.String()),
    prestigeCrestBorderLevel: Type.Optional(Type.Integer()),
  },
  { ref: 'lol-challenges-v1.PlayerClientPreferencesDto' },
)

export type LolChallengesV1PlayerClientPreferencesDto = Static<
  typeof LolChallengesV1PlayerClientPreferencesDtoSchema
>

export const LolChallengesV1ChallengePointDtoSchema = Type.Object(
  {
    level: Type.String(),
    current: Type.Integer(),
    max: Type.Integer(),
    percentile: Type.Optional(Type.Number()),
    position: Type.Optional(Type.Integer()),
  },
  { ref: 'lol-challenges-v1.ChallengePointDto' },
)

export type LolChallengesV1ChallengePointDto = Static<typeof LolChallengesV1ChallengePointDtoSchema>

export const LolChallengesV1PlayerInfoDtoSchema = Type.Object(
  {
    challenges: Type.Array(LolChallengesV1ChallengeInfoDtoSchema),
    preferences: LolChallengesV1PlayerClientPreferencesDtoSchema,
    totalPoints: LolChallengesV1ChallengePointDtoSchema,
    categoryPoints: Type.Record(Type.String(), LolChallengesV1ChallengePointDtoSchema),
  },
  { ref: 'lol-challenges-v1.PlayerInfoDto' },
)

export type LolChallengesV1PlayerInfoDto = Static<typeof LolChallengesV1PlayerInfoDtoSchema>

export const LolRsoMatchV1MatchDtoSchema = Type.Object(
  {},
  { ref: 'lol-rso-match-v1.MatchDto', description: 'UNKNOWN TYPE.' },
)

export type LolRsoMatchV1MatchDto = Static<typeof LolRsoMatchV1MatchDtoSchema>

export const LolRsoMatchV1TimelineDtoSchema = Type.Object(
  {},
  { ref: 'lol-rso-match-v1.TimelineDto', description: 'UNKNOWN TYPE.' },
)

export type LolRsoMatchV1TimelineDto = Static<typeof LolRsoMatchV1TimelineDtoSchema>

export const LolStatusV4ContentDtoSchema = Type.Object(
  { locale: Type.String(), content: Type.String() },
  { ref: 'lol-status-v4.ContentDto' },
)

export type LolStatusV4ContentDto = Static<typeof LolStatusV4ContentDtoSchema>

export const LolStatusV4UpdateDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    author: Type.String(),
    publish: Type.Boolean(),
    publish_locations: Type.Array(
      Type.Union([Type.Literal('riotclient'), Type.Literal('riotstatus'), Type.Literal('game')]),
      { description: '(Legal values: riotclient, riotstatus, game)' },
    ),
    translations: Type.Array(LolStatusV4ContentDtoSchema),
    created_at: Type.String(),
    updated_at: Type.String(),
  },
  { ref: 'lol-status-v4.UpdateDto' },
)

export type LolStatusV4UpdateDto = Static<typeof LolStatusV4UpdateDtoSchema>

export const LolStatusV4StatusDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    maintenance_status: Type.Optional(
      Type.Union(
        [Type.Literal('scheduled'), Type.Literal('in_progress'), Type.Literal('complete')],
        { description: '(Legal values:  scheduled,  in_progress,  complete)' },
      ),
    ),
    incident_severity: Type.Optional(
      Type.Union([Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')], {
        description: '(Legal values:  info,  warning,  critical)',
      }),
    ),
    titles: Type.Array(LolStatusV4ContentDtoSchema),
    updates: Type.Array(LolStatusV4UpdateDtoSchema),
    created_at: Type.String(),
    archive_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    platforms: Type.Array(
      Type.Union([
        Type.Literal('windows'),
        Type.Literal('macos'),
        Type.Literal('android'),
        Type.Literal('ios'),
        Type.Literal('ps4'),
        Type.Literal('xbone'),
        Type.Literal('switch'),
      ]),
      { description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' },
    ),
  },
  { ref: 'lol-status-v4.StatusDto' },
)

export type LolStatusV4StatusDto = Static<typeof LolStatusV4StatusDtoSchema>

export const LolStatusV4PlatformDataDtoSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    locales: Type.Array(Type.String()),
    maintenances: Type.Array(LolStatusV4StatusDtoSchema),
    incidents: Type.Array(LolStatusV4StatusDtoSchema),
  },
  { ref: 'lol-status-v4.PlatformDataDto' },
)

export type LolStatusV4PlatformDataDto = Static<typeof LolStatusV4PlatformDataDtoSchema>

export const LorDeckV1DeckDtoSchema = Type.Object(
  { id: Type.String(), name: Type.String(), code: Type.String() },
  { ref: 'lor-deck-v1.DeckDto' },
)

export type LorDeckV1DeckDto = Static<typeof LorDeckV1DeckDtoSchema>

export const LorDeckV1NewDeckDtoSchema = Type.Object(
  { name: Type.String(), code: Type.String() },
  { ref: 'lor-deck-v1.NewDeckDto' },
)

export type LorDeckV1NewDeckDto = Static<typeof LorDeckV1NewDeckDtoSchema>

export const LorInventoryV1CardDtoSchema = Type.Object(
  { code: Type.String(), count: Type.String() },
  { ref: 'lor-inventory-v1.CardDto' },
)

export type LorInventoryV1CardDto = Static<typeof LorInventoryV1CardDtoSchema>

export const LorMatchV1MetadataDtoSchema = Type.Object(
  {
    data_version: Type.String({ description: 'Match data version.' }),
    match_id: Type.String({ description: 'Match id.' }),
    participants: Type.Array(Type.String(), { description: 'A list of participant PUUIDs.' }),
  },
  { ref: 'lor-match-v1.MetadataDto' },
)

export type LorMatchV1MetadataDto = Static<typeof LorMatchV1MetadataDtoSchema>

export const LorMatchV1PlayerDtoSchema = Type.Object(
  {
    puuid: Type.String(),
    deck_id: Type.String(),
    deck_code: Type.String({
      description:
        'Code for the deck played. Refer to LOR documentation for details on deck codes.',
    }),
    factions: Type.Array(Type.String()),
    game_outcome: Type.String(),
    order_of_play: Type.Integer({ description: 'The order in which the players took turns.' }),
  },
  { ref: 'lor-match-v1.PlayerDto' },
)

export type LorMatchV1PlayerDto = Static<typeof LorMatchV1PlayerDtoSchema>

export const LorMatchV1InfoDtoSchema = Type.Object(
  {
    game_mode: Type.Union(
      [Type.Literal('Constructed'), Type.Literal('Expeditions'), Type.Literal('Tutorial')],
      { description: '(Legal values:  Constructed,  Expeditions,  Tutorial)' },
    ),
    game_type: Type.Union(
      [
        Type.Literal('Ranked'),
        Type.Literal('Normal'),
        Type.Literal('AI'),
        Type.Literal('Tutorial'),
        Type.Literal('VanillaTrial'),
        Type.Literal('Singleton'),
        Type.Literal('StandardGauntlet'),
      ],
      {
        description:
          '(Legal values:  Ranked,  Normal,  AI,  Tutorial,  VanillaTrial,  Singleton,  StandardGauntlet)',
      },
    ),
    game_start_time_utc: Type.String(),
    game_version: Type.String(),
    game_format: Type.Union([Type.Literal('standard'), Type.Literal('eternal')], {
      description: '(Legal values:  standard,  eternal)',
    }),
    players: Type.Array(LorMatchV1PlayerDtoSchema),
    total_turn_count: Type.Integer({ description: 'Total turns taken by both players.' }),
  },
  { ref: 'lor-match-v1.InfoDto' },
)

export type LorMatchV1InfoDto = Static<typeof LorMatchV1InfoDtoSchema>

export const LorMatchV1MatchDtoSchema = Type.Object(
  { metadata: LorMatchV1MetadataDtoSchema, info: LorMatchV1InfoDtoSchema },
  { ref: 'lor-match-v1.MatchDto' },
)

export type LorMatchV1MatchDto = Static<typeof LorMatchV1MatchDtoSchema>

export const LorRankedV1PlayerDtoSchema = Type.Object(
  {
    name: Type.String(),
    rank: Type.Integer(),
    lp: Type.Integer({ description: 'League points.' }),
  },
  { ref: 'lor-ranked-v1.PlayerDto' },
)

export type LorRankedV1PlayerDto = Static<typeof LorRankedV1PlayerDtoSchema>

export const LorRankedV1LeaderboardDtoSchema = Type.Object(
  {
    players: Type.Array(LorRankedV1PlayerDtoSchema, {
      description: 'A list of players in Master tier.',
    }),
  },
  { ref: 'lor-ranked-v1.LeaderboardDto' },
)

export type LorRankedV1LeaderboardDto = Static<typeof LorRankedV1LeaderboardDtoSchema>

export const LorStatusV1ContentDtoSchema = Type.Object(
  { locale: Type.String(), content: Type.String() },
  { ref: 'lor-status-v1.ContentDto' },
)

export type LorStatusV1ContentDto = Static<typeof LorStatusV1ContentDtoSchema>

export const LorStatusV1UpdateDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    author: Type.String(),
    publish: Type.Boolean(),
    publish_locations: Type.Array(
      Type.Union([Type.Literal('riotclient'), Type.Literal('riotstatus'), Type.Literal('game')]),
      { description: '(Legal values: riotclient, riotstatus, game)' },
    ),
    translations: Type.Array(LorStatusV1ContentDtoSchema),
    created_at: Type.String(),
    updated_at: Type.String(),
  },
  { ref: 'lor-status-v1.UpdateDto' },
)

export type LorStatusV1UpdateDto = Static<typeof LorStatusV1UpdateDtoSchema>

export const LorStatusV1StatusDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    maintenance_status: Type.Union(
      [Type.Literal('scheduled'), Type.Literal('in_progress'), Type.Literal('complete')],
      { description: '(Legal values:  scheduled,  in_progress,  complete)' },
    ),
    incident_severity: Type.Union(
      [Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')],
      { description: '(Legal values:  info,  warning,  critical)' },
    ),
    titles: Type.Array(LorStatusV1ContentDtoSchema),
    updates: Type.Array(LorStatusV1UpdateDtoSchema),
    created_at: Type.String(),
    archive_at: Type.String(),
    updated_at: Type.String(),
    platforms: Type.Array(
      Type.Union([
        Type.Literal('windows'),
        Type.Literal('macos'),
        Type.Literal('android'),
        Type.Literal('ios'),
        Type.Literal('ps4'),
        Type.Literal('xbone'),
        Type.Literal('switch'),
      ]),
      { description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' },
    ),
  },
  { ref: 'lor-status-v1.StatusDto' },
)

export type LorStatusV1StatusDto = Static<typeof LorStatusV1StatusDtoSchema>

export const LorStatusV1PlatformDataDtoSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    locales: Type.Array(Type.String()),
    maintenances: Type.Array(LorStatusV1StatusDtoSchema),
    incidents: Type.Array(LorStatusV1StatusDtoSchema),
  },
  { ref: 'lor-status-v1.PlatformDataDto' },
)

export type LorStatusV1PlatformDataDto = Static<typeof LorStatusV1PlatformDataDtoSchema>

export const MatchV5ReplayDTOSchema = Type.Object(
  {
    total: Type.Integer({ description: 'Total of replay files' }),
    matchFileURLs: Type.Array(Type.String()),
  },
  { ref: 'match-v5.ReplayDTO' },
)

export type MatchV5ReplayDTO = Static<typeof MatchV5ReplayDTOSchema>

export const MatchV5MetadataDtoSchema = Type.Object(
  {
    dataVersion: Type.String({ description: 'Match data version.' }),
    matchId: Type.String({ description: 'Match id.' }),
    participants: Type.Array(Type.String(), { description: 'A list of participant PUUIDs.' }),
  },
  { ref: 'match-v5.MetadataDto' },
)

export type MatchV5MetadataDto = Static<typeof MatchV5MetadataDtoSchema>

export const MatchV5ChallengesDtoSchema = Type.Object(
  {
    '12AssistStreakCount': Type.Optional(Type.Integer()),
    baronBuffGoldAdvantageOverThreshold: Type.Optional(Type.Integer()),
    controlWardTimeCoverageInRiverOrEnemyHalf: Type.Optional(Type.Number()),
    earliestBaron: Type.Optional(Type.Number()),
    earliestDragonTakedown: Type.Optional(Type.Number()),
    earliestElderDragon: Type.Optional(Type.Number()),
    earlyLaningPhaseGoldExpAdvantage: Type.Optional(Type.Number()),
    fasterSupportQuestCompletion: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
    fastestLegendary: Type.Optional(Type.Number()),
    hadAfkTeammate: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
    highestChampionDamage: Type.Optional(Type.Integer()),
    highestCrowdControlScore: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
    highestWardKills: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
    junglerKillsEarlyJungle: Type.Optional(Type.Integer()),
    killsOnLanersEarlyJungleAsJungler: Type.Optional(Type.Integer()),
    laningPhaseGoldExpAdvantage: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
    legendaryCount: Type.Optional(Type.Integer()),
    maxCsAdvantageOnLaneOpponent: Type.Optional(Type.Number()),
    maxLevelLeadLaneOpponent: Type.Optional(Type.Integer()),
    mostWardsDestroyedOneSweeper: Type.Optional(Type.Integer()),
    mythicItemUsed: Type.Optional(Type.Integer()),
    playedChampSelectPosition: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
    soloTurretsLategame: Type.Optional(Type.Integer()),
    takedownsFirst25Minutes: Type.Optional(Type.Integer()),
    teleportTakedowns: Type.Optional(Type.Integer()),
    thirdInhibitorDestroyedTime: Type.Optional(Type.Number()),
    threeWardsOneSweeperCount: Type.Optional(Type.Integer()),
    visionScoreAdvantageLaneOpponent: Type.Optional(Type.Number()),
    InfernalScalePickup: Type.Optional(Type.Integer()),
    fistBumpParticipation: Type.Optional(Type.Integer()),
    voidMonsterKill: Type.Optional(Type.Integer()),
    abilityUses: Type.Optional(Type.Integer()),
    acesBefore15Minutes: Type.Optional(Type.Integer()),
    alliedJungleMonsterKills: Type.Optional(Type.Number()),
    baronTakedowns: Type.Optional(Type.Integer()),
    blastConeOppositeOpponentCount: Type.Optional(Type.Integer()),
    bountyGold: Type.Optional(Type.Number()),
    buffsStolen: Type.Optional(Type.Integer()),
    completeSupportQuestInTime: Type.Optional(Type.Integer()),
    controlWardsPlaced: Type.Optional(Type.Integer()),
    damagePerMinute: Type.Optional(Type.Number()),
    damageTakenOnTeamPercentage: Type.Optional(Type.Number()),
    dancedWithRiftHerald: Type.Optional(Type.Integer()),
    deathsByEnemyChamps: Type.Optional(Type.Integer()),
    dodgeSkillShotsSmallWindow: Type.Optional(Type.Integer()),
    doubleAces: Type.Optional(Type.Integer()),
    dragonTakedowns: Type.Optional(Type.Integer()),
    legendaryItemUsed: Type.Optional(Type.Array(Type.Integer())),
    effectiveHealAndShielding: Type.Optional(Type.Number()),
    elderDragonKillsWithOpposingSoul: Type.Optional(Type.Integer()),
    elderDragonMultikills: Type.Optional(Type.Integer()),
    enemyChampionImmobilizations: Type.Optional(Type.Integer()),
    enemyJungleMonsterKills: Type.Optional(Type.Number()),
    epicMonsterKillsNearEnemyJungler: Type.Optional(Type.Integer()),
    epicMonsterKillsWithin30SecondsOfSpawn: Type.Optional(Type.Integer()),
    epicMonsterSteals: Type.Optional(Type.Integer()),
    epicMonsterStolenWithoutSmite: Type.Optional(Type.Integer()),
    firstTurretKilled: Type.Optional(Type.Number()),
    firstTurretKilledTime: Type.Optional(Type.Number()),
    flawlessAces: Type.Optional(Type.Integer()),
    fullTeamTakedown: Type.Optional(Type.Integer()),
    gameLength: Type.Optional(Type.Number()),
    getTakedownsInAllLanesEarlyJungleAsLaner: Type.Optional(Type.Integer()),
    goldPerMinute: Type.Optional(Type.Number()),
    hadOpenNexus: Type.Optional(Type.Integer()),
    immobilizeAndKillWithAlly: Type.Optional(Type.Integer()),
    initialBuffCount: Type.Optional(Type.Integer()),
    initialCrabCount: Type.Optional(Type.Integer()),
    jungleCsBefore10Minutes: Type.Optional(Type.Number()),
    junglerTakedownsNearDamagedEpicMonster: Type.Optional(Type.Integer()),
    kda: Type.Optional(Type.Number()),
    killAfterHiddenWithAlly: Type.Optional(Type.Integer()),
    killedChampTookFullTeamDamageSurvived: Type.Optional(Type.Integer()),
    killingSprees: Type.Optional(Type.Integer()),
    killParticipation: Type.Optional(Type.Number()),
    killsNearEnemyTurret: Type.Optional(Type.Integer()),
    killsOnOtherLanesEarlyJungleAsLaner: Type.Optional(Type.Integer()),
    killsOnRecentlyHealedByAramPack: Type.Optional(Type.Integer()),
    killsUnderOwnTurret: Type.Optional(Type.Integer()),
    killsWithHelpFromEpicMonster: Type.Optional(Type.Integer()),
    knockEnemyIntoTeamAndKill: Type.Optional(Type.Integer()),
    kTurretsDestroyedBeforePlatesFall: Type.Optional(Type.Integer()),
    landSkillShotsEarlyGame: Type.Optional(Type.Integer()),
    laneMinionsFirst10Minutes: Type.Optional(Type.Integer()),
    lostAnInhibitor: Type.Optional(Type.Integer()),
    maxKillDeficit: Type.Optional(Type.Integer()),
    mejaisFullStackInTime: Type.Optional(Type.Integer()),
    moreEnemyJungleThanOpponent: Type.Optional(Type.Number()),
    multiKillOneSpell: Type.Optional(
      Type.Integer({
        description:
          "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
      }),
    ),
    multikills: Type.Optional(Type.Integer()),
    multikillsAfterAggressiveFlash: Type.Optional(Type.Integer()),
    multiTurretRiftHeraldCount: Type.Optional(Type.Integer()),
    outerTurretExecutesBefore10Minutes: Type.Optional(Type.Integer()),
    outnumberedKills: Type.Optional(Type.Integer()),
    outnumberedNexusKill: Type.Optional(Type.Integer()),
    perfectDragonSoulsTaken: Type.Optional(Type.Integer()),
    perfectGame: Type.Optional(Type.Integer()),
    pickKillWithAlly: Type.Optional(Type.Integer()),
    poroExplosions: Type.Optional(Type.Integer()),
    quickCleanse: Type.Optional(Type.Integer()),
    quickFirstTurret: Type.Optional(Type.Integer()),
    quickSoloKills: Type.Optional(Type.Integer()),
    riftHeraldTakedowns: Type.Optional(Type.Integer()),
    saveAllyFromDeath: Type.Optional(Type.Integer()),
    scuttleCrabKills: Type.Optional(Type.Integer()),
    shortestTimeToAceFromFirstTakedown: Type.Optional(Type.Number()),
    skillshotsDodged: Type.Optional(Type.Integer()),
    skillshotsHit: Type.Optional(Type.Integer()),
    snowballsHit: Type.Optional(Type.Integer()),
    soloBaronKills: Type.Optional(Type.Integer()),
    SWARM_DefeatAatrox: Type.Optional(Type.Integer()),
    SWARM_DefeatBriar: Type.Optional(Type.Integer()),
    SWARM_DefeatMiniBosses: Type.Optional(Type.Integer()),
    SWARM_EvolveWeapon: Type.Optional(Type.Integer()),
    SWARM_Have3Passives: Type.Optional(Type.Integer()),
    SWARM_KillEnemy: Type.Optional(Type.Integer()),
    SWARM_PickupGold: Type.Optional(Type.Number()),
    SWARM_ReachLevel50: Type.Optional(Type.Integer()),
    SWARM_Survive15Min: Type.Optional(Type.Integer()),
    SWARM_WinWith5EvolvedWeapons: Type.Optional(Type.Integer()),
    soloKills: Type.Optional(Type.Integer()),
    stealthWardsPlaced: Type.Optional(Type.Integer()),
    survivedSingleDigitHpCount: Type.Optional(Type.Integer()),
    survivedThreeImmobilizesInFight: Type.Optional(Type.Integer()),
    takedownOnFirstTurret: Type.Optional(Type.Integer()),
    takedowns: Type.Optional(Type.Integer()),
    takedownsAfterGainingLevelAdvantage: Type.Optional(Type.Integer()),
    takedownsBeforeJungleMinionSpawn: Type.Optional(Type.Integer()),
    takedownsFirstXMinutes: Type.Optional(Type.Integer()),
    takedownsInAlcove: Type.Optional(Type.Integer()),
    takedownsInEnemyFountain: Type.Optional(Type.Integer()),
    teamBaronKills: Type.Optional(Type.Integer()),
    teamDamagePercentage: Type.Optional(Type.Number()),
    teamElderDragonKills: Type.Optional(Type.Integer()),
    teamRiftHeraldKills: Type.Optional(Type.Integer()),
    tookLargeDamageSurvived: Type.Optional(Type.Integer()),
    turretPlatesTaken: Type.Optional(Type.Integer()),
    turretsTakenWithRiftHerald: Type.Optional(
      Type.Integer({
        description:
          'Any player who damages a tower that is destroyed within 30 seconds of a Rift Herald charge will receive credit. A player who does not damage the tower will not receive credit.',
      }),
    ),
    turretTakedowns: Type.Optional(Type.Integer()),
    twentyMinionsIn3SecondsCount: Type.Optional(Type.Integer()),
    twoWardsOneSweeperCount: Type.Optional(Type.Integer()),
    unseenRecalls: Type.Optional(Type.Integer()),
    visionScorePerMinute: Type.Optional(Type.Number()),
    wardsGuarded: Type.Optional(Type.Integer()),
    wardTakedowns: Type.Optional(Type.Integer()),
    wardTakedownsBefore20M: Type.Optional(Type.Integer()),
    HealFromMapSources: Type.Optional(Type.Number()),
  },
  { ref: 'match-v5.ChallengesDto', description: 'Challenges DTO' },
)

export type MatchV5ChallengesDto = Static<typeof MatchV5ChallengesDtoSchema>

export const MatchV5MissionsDtoSchema = Type.Object(
  {
    playerScore0: Type.Optional(Type.Number()),
    playerScore1: Type.Optional(Type.Number()),
    playerScore2: Type.Optional(Type.Number()),
    playerScore3: Type.Optional(Type.Number()),
    playerScore4: Type.Optional(Type.Number()),
    playerScore5: Type.Optional(Type.Number()),
    playerScore6: Type.Optional(Type.Number()),
    playerScore7: Type.Optional(Type.Number()),
    playerScore8: Type.Optional(Type.Number()),
    playerScore9: Type.Optional(Type.Number()),
    playerScore10: Type.Optional(Type.Number()),
    playerScore11: Type.Optional(Type.Number()),
  },
  { ref: 'match-v5.MissionsDto', description: 'Missions DTO' },
)

export type MatchV5MissionsDto = Static<typeof MatchV5MissionsDtoSchema>

export const MatchV5PerkStatsDtoSchema = Type.Object(
  { defense: Type.Integer(), flex: Type.Integer(), offense: Type.Integer() },
  { ref: 'match-v5.PerkStatsDto' },
)

export type MatchV5PerkStatsDto = Static<typeof MatchV5PerkStatsDtoSchema>

export const MatchV5PerkStyleSelectionDtoSchema = Type.Object(
  { perk: Type.Integer(), var1: Type.Integer(), var2: Type.Integer(), var3: Type.Integer() },
  { ref: 'match-v5.PerkStyleSelectionDto' },
)

export type MatchV5PerkStyleSelectionDto = Static<typeof MatchV5PerkStyleSelectionDtoSchema>

export const MatchV5PerkStyleDtoSchema = Type.Object(
  {
    description: Type.String(),
    selections: Type.Array(MatchV5PerkStyleSelectionDtoSchema),
    style: Type.Integer(),
  },
  { ref: 'match-v5.PerkStyleDto' },
)

export type MatchV5PerkStyleDto = Static<typeof MatchV5PerkStyleDtoSchema>

export const MatchV5PerksDtoSchema = Type.Object(
  { statPerks: MatchV5PerkStatsDtoSchema, styles: Type.Array(MatchV5PerkStyleDtoSchema) },
  { ref: 'match-v5.PerksDto' },
)

export type MatchV5PerksDto = Static<typeof MatchV5PerksDtoSchema>

export const MatchV5ParticipantPlayerBehaviorDtoSchema = Type.Object(
  { PlayerBehavior_IsHeroInCombat: Type.Optional(Type.Integer()) },
  { ref: 'match-v5.ParticipantPlayerBehaviorDto' },
)

export type MatchV5ParticipantPlayerBehaviorDto = Static<
  typeof MatchV5ParticipantPlayerBehaviorDtoSchema
>

export const MatchV5ParticipantDtoSchema = Type.Object(
  {
    allInPings: Type.Optional(Type.Integer({ description: 'Yellow crossed swords' })),
    assistMePings: Type.Optional(Type.Integer({ description: 'Green flag' })),
    assists: Type.Integer(),
    baronKills: Type.Integer(),
    bountyLevel: Type.Optional(Type.Integer()),
    champExperience: Type.Integer(),
    champLevel: Type.Integer(),
    championId: Type.Integer({
      description:
        'Prior to patch 11.4, on Feb 18th, 2021, this field returned invalid championIds. We recommend determining the champion based on the championName field for matches played prior to patch 11.4.',
    }),
    championName: Type.String(),
    commandPings: Type.Optional(Type.Integer({ description: 'Blue generic ping (ALT+click)' })),
    championTransform: Type.Integer({
      description:
        "This field is currently only utilized for Kayn's transformations. (Legal values: 0 - None, 1 - Slayer, 2 - Assassin)",
    }),
    consumablesPurchased: Type.Integer(),
    challenges: Type.Optional(MatchV5ChallengesDtoSchema),
    damageDealtToBuildings: Type.Optional(Type.Integer()),
    damageDealtToObjectives: Type.Integer(),
    damageDealtToTurrets: Type.Integer(),
    damageSelfMitigated: Type.Integer(),
    deaths: Type.Integer(),
    detectorWardsPlaced: Type.Integer(),
    doubleKills: Type.Integer(),
    dragonKills: Type.Integer(),
    eligibleForProgression: Type.Optional(Type.Boolean()),
    enemyMissingPings: Type.Optional(Type.Integer({ description: 'Yellow questionmark' })),
    enemyVisionPings: Type.Optional(Type.Integer({ description: 'Red eyeball' })),
    firstBloodAssist: Type.Boolean(),
    firstBloodKill: Type.Boolean(),
    firstTowerAssist: Type.Boolean(),
    firstTowerKill: Type.Boolean(),
    gameEndedInEarlySurrender: Type.Boolean({
      description:
        "This is an offshoot of the OneStone challenge. The code checks if a spell with the same instance ID does the final point of damage to at least 2 Champions. It doesn't matter if they're enemies, but you cannot hurt your friends.",
    }),
    gameEndedInSurrender: Type.Boolean(),
    holdPings: Type.Optional(Type.Integer()),
    getBackPings: Type.Optional(
      Type.Integer({ description: 'Yellow circle with horizontal line' }),
    ),
    goldEarned: Type.Integer(),
    goldSpent: Type.Integer(),
    individualPosition: Type.String({
      description:
        'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
    }),
    inhibitorKills: Type.Integer(),
    inhibitorTakedowns: Type.Optional(Type.Integer()),
    inhibitorsLost: Type.Optional(Type.Integer()),
    item0: Type.Integer(),
    item1: Type.Integer(),
    item2: Type.Integer(),
    item3: Type.Integer(),
    item4: Type.Integer(),
    item5: Type.Integer(),
    item6: Type.Integer(),
    itemsPurchased: Type.Integer(),
    killingSprees: Type.Integer(),
    kills: Type.Integer(),
    lane: Type.String(),
    largestCriticalStrike: Type.Integer(),
    largestKillingSpree: Type.Integer(),
    largestMultiKill: Type.Integer(),
    longestTimeSpentLiving: Type.Integer(),
    magicDamageDealt: Type.Integer(),
    magicDamageDealtToChampions: Type.Integer(),
    magicDamageTaken: Type.Integer(),
    missions: Type.Optional(MatchV5MissionsDtoSchema),
    neutralMinionsKilled: Type.Integer({
      description:
        'neutralMinionsKilled = mNeutralMinionsKilled, which is incremented on kills of kPet and kJungleMonster',
    }),
    needVisionPings: Type.Optional(Type.Integer({ description: 'Green ward' })),
    nexusKills: Type.Integer(),
    nexusTakedowns: Type.Optional(Type.Integer()),
    nexusLost: Type.Optional(Type.Integer()),
    objectivesStolen: Type.Integer(),
    objectivesStolenAssists: Type.Integer(),
    onMyWayPings: Type.Optional(Type.Integer({ description: 'Blue arrow pointing at ground' })),
    participantId: Type.Integer(),
    playerScore0: Type.Optional(Type.Number()),
    playerScore1: Type.Optional(Type.Number()),
    playerScore2: Type.Optional(Type.Number()),
    playerScore3: Type.Optional(Type.Number()),
    playerScore4: Type.Optional(Type.Number()),
    playerScore5: Type.Optional(Type.Number()),
    playerScore6: Type.Optional(Type.Number()),
    playerScore7: Type.Optional(Type.Number()),
    playerScore8: Type.Optional(Type.Number()),
    playerScore9: Type.Optional(Type.Number()),
    playerScore10: Type.Optional(Type.Number()),
    playerScore11: Type.Optional(Type.Number()),
    pentaKills: Type.Integer(),
    perks: MatchV5PerksDtoSchema,
    physicalDamageDealt: Type.Integer(),
    physicalDamageDealtToChampions: Type.Integer(),
    physicalDamageTaken: Type.Integer(),
    placement: Type.Optional(Type.Integer()),
    playerAugment1: Type.Optional(Type.Integer()),
    playerAugment2: Type.Optional(Type.Integer()),
    playerAugment3: Type.Optional(Type.Integer()),
    playerAugment4: Type.Optional(Type.Integer()),
    playerSubteamId: Type.Optional(Type.Integer()),
    pushPings: Type.Optional(Type.Integer({ description: 'Green minion' })),
    profileIcon: Type.Integer(),
    puuid: Type.String(),
    quadraKills: Type.Integer(),
    riotIdGameName: Type.Optional(Type.String()),
    riotIdTagline: Type.Optional(Type.String()),
    role: Type.String(),
    sightWardsBoughtInGame: Type.Integer(),
    spell1Casts: Type.Integer(),
    spell2Casts: Type.Integer(),
    spell3Casts: Type.Integer(),
    spell4Casts: Type.Integer(),
    subteamPlacement: Type.Optional(Type.Integer()),
    summoner1Casts: Type.Integer(),
    summoner1Id: Type.Integer(),
    summoner2Casts: Type.Integer(),
    summoner2Id: Type.Integer(),
    summonerId: Type.String(),
    summonerLevel: Type.Integer(),
    summonerName: Type.String(),
    teamEarlySurrendered: Type.Boolean(),
    teamId: Type.Integer(),
    teamPosition: Type.String({
      description:
        'Both individualPosition and teamPosition are computed by the game server and are different versions of the most likely position played by a player. The individualPosition is the best guess for which position the player actually played in isolation of anything else. The teamPosition is the best guess for which position the player actually played if we add the constraint that each team must have one top player, one jungle, one middle, etc. Generally the recommendation is to use the teamPosition field over the individualPosition field.',
    }),
    timeCCingOthers: Type.Integer(),
    timePlayed: Type.Integer(),
    totalAllyJungleMinionsKilled: Type.Optional(Type.Integer()),
    totalDamageDealt: Type.Integer(),
    totalDamageDealtToChampions: Type.Integer(),
    totalDamageShieldedOnTeammates: Type.Integer(),
    totalDamageTaken: Type.Integer(),
    totalEnemyJungleMinionsKilled: Type.Optional(Type.Integer()),
    totalHeal: Type.Integer({
      description:
        'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHeal is incremented by the amount of health received. This includes healing enemies, jungle monsters, yourself, etc',
    }),
    totalHealsOnTeammates: Type.Integer({
      description:
        'Whenever positive health is applied (which translates to all heals in the game but not things like regeneration), totalHealsOnTeammates is incremented by the amount of health received.  This is post modified, so if you heal someone missing 5 health for 100 you will get +5 totalHealsOnTeammates',
    }),
    totalMinionsKilled: Type.Integer({
      description:
        'totalMillionsKilled = mMinionsKilled, which is only incremented on kills of kTeamMinion, kMeleeLaneMinion, kSuperLaneMinion, kRangedLaneMinion and kSiegeLaneMinion',
    }),
    totalTimeCCDealt: Type.Integer(),
    totalTimeSpentDead: Type.Integer(),
    totalUnitsHealed: Type.Integer(),
    tripleKills: Type.Integer(),
    trueDamageDealt: Type.Integer(),
    trueDamageDealtToChampions: Type.Integer(),
    trueDamageTaken: Type.Integer(),
    turretKills: Type.Integer(),
    turretTakedowns: Type.Optional(Type.Integer()),
    turretsLost: Type.Optional(Type.Integer()),
    unrealKills: Type.Integer(),
    visionScore: Type.Integer(),
    visionClearedPings: Type.Optional(Type.Integer()),
    visionWardsBoughtInGame: Type.Integer(),
    wardsKilled: Type.Integer(),
    wardsPlaced: Type.Integer(),
    win: Type.Boolean(),
    baitPings: Type.Optional(Type.Integer()),
    dangerPings: Type.Optional(
      Type.Integer({ description: 'https://github.com/RiotGames/developer-relations/issues/870' }),
    ),
    basicPings: Type.Optional(
      Type.Integer({ description: 'https://github.com/RiotGames/developer-relations/issues/814' }),
    ),
    playerAugment5: Type.Optional(Type.Integer()),
    playerAugment6: Type.Optional(Type.Integer()),
    riotIdName: Type.Optional(
      Type.String({
        description:
          'Deprecated, use `riotIdGameName`. This field name was briefly used instead of `riotIdGameName`, prior to patch 14.5.',
      }),
    ),
    retreatPings: Type.Optional(
      Type.Integer({ description: 'https://github.com/RiotGames/developer-relations/issues/814' }),
    ),
    championSkinId: Type.Optional(Type.Integer()),
    damageDealtToEpicMonsters: Type.Optional(Type.Integer()),
    roleBoundItem: Type.Optional(Type.Integer()),
    PlayerBehavior: Type.Optional(MatchV5ParticipantPlayerBehaviorDtoSchema),
    causedGameEndFromIGNBSurrender: Type.Optional(Type.Boolean()),
    gameEndedInIGNBSurrender: Type.Optional(Type.Boolean()),
    positionAssignedByMatchmaking: Type.Optional(Type.String()),
    selectedRolePreferences: Type.Optional(Type.String()),
    teamIGNBSurrendered: Type.Optional(Type.Boolean()),
    wasPremadeWithIGNBGameEndCauser: Type.Optional(Type.Boolean()),
    wasPremadeWithSevereTransgressor: Type.Optional(Type.Boolean()),
    wasSevereTransgressor: Type.Optional(Type.Boolean()),
  },
  { ref: 'match-v5.ParticipantDto' },
)

export type MatchV5ParticipantDto = Static<typeof MatchV5ParticipantDtoSchema>

export const MatchV5BanDtoSchema = Type.Object(
  { championId: Type.Integer(), pickTurn: Type.Integer() },
  { ref: 'match-v5.BanDto' },
)

export type MatchV5BanDto = Static<typeof MatchV5BanDtoSchema>

export const MatchV5ObjectiveDtoSchema = Type.Object(
  { first: Type.Boolean(), kills: Type.Integer() },
  { ref: 'match-v5.ObjectiveDto' },
)

export type MatchV5ObjectiveDto = Static<typeof MatchV5ObjectiveDtoSchema>

export const MatchV5ObjectivesDtoSchema = Type.Object(
  {
    baron: MatchV5ObjectiveDtoSchema,
    champion: MatchV5ObjectiveDtoSchema,
    dragon: MatchV5ObjectiveDtoSchema,
    horde: Type.Optional(MatchV5ObjectiveDtoSchema),
    inhibitor: MatchV5ObjectiveDtoSchema,
    riftHerald: MatchV5ObjectiveDtoSchema,
    tower: MatchV5ObjectiveDtoSchema,
    atakhan: Type.Optional(MatchV5ObjectiveDtoSchema),
  },
  { ref: 'match-v5.ObjectivesDto' },
)

export type MatchV5ObjectivesDto = Static<typeof MatchV5ObjectivesDtoSchema>

export const MatchV5FeatDtoSchema = Type.Object(
  { featState: Type.Optional(Type.Integer()) },
  { ref: 'match-v5.FeatDto' },
)

export type MatchV5FeatDto = Static<typeof MatchV5FeatDtoSchema>

export const MatchV5FeatsDtoSchema = Type.Object(
  {
    EPIC_MONSTER_KILL: Type.Optional(MatchV5FeatDtoSchema),
    FIRST_BLOOD: Type.Optional(MatchV5FeatDtoSchema),
    FIRST_TURRET: Type.Optional(MatchV5FeatDtoSchema),
  },
  { ref: 'match-v5.FeatsDto' },
)

export type MatchV5FeatsDto = Static<typeof MatchV5FeatsDtoSchema>

export const MatchV5TeamDtoSchema = Type.Object(
  {
    bans: Type.Array(MatchV5BanDtoSchema),
    objectives: MatchV5ObjectivesDtoSchema,
    teamId: Type.Integer(),
    win: Type.Boolean(),
    feats: Type.Optional(MatchV5FeatsDtoSchema),
  },
  { ref: 'match-v5.TeamDto' },
)

export type MatchV5TeamDto = Static<typeof MatchV5TeamDtoSchema>

export const MatchV5InfoDtoSchema = Type.Object(
  {
    endOfGameResult: Type.Optional(
      Type.String({ description: 'Refer to indicate if the game ended in termination.' }),
    ),
    gameCreation: Type.Integer({
      description:
        'Unix timestamp for when the game is created on the game server (i.e., the loading screen).',
    }),
    gameDuration: Type.Integer({
      description:
        "Prior to patch 11.20, this field returns the game length in milliseconds calculated from gameEndTimestamp - gameStartTimestamp. Post patch 11.20, this field returns the max timePlayed of any participant in the game in seconds, which makes the behavior of this field consistent with that of match-v4. The best way to handling the change in this field is to treat the value as milliseconds if the gameEndTimestamp field isn't in the response and to treat the value as seconds if gameEndTimestamp is in the response.",
    }),
    gameEndTimestamp: Type.Optional(
      Type.Integer({
        description:
          'Unix timestamp for when match ends on the game server. This timestamp can occasionally be significantly longer than when the match "ends". The most reliable way of determining the timestamp for the end of the match would be to add the max time played of any participant to the gameStartTimestamp. This field was added to match-v5 in patch 11.20 on Oct 5th, 2021.',
      }),
    ),
    gameId: Type.Integer(),
    gameMode: Type.String({ description: 'Refer to the Game Constants documentation.' }),
    gameName: Type.String(),
    gameStartTimestamp: Type.Integer({
      description: 'Unix timestamp for when match starts on the game server.',
    }),
    gameType: Type.String(),
    gameVersion: Type.String({
      description: 'The first two parts can be used to determine the patch a game was played on.',
    }),
    mapId: Type.Integer({ description: 'Refer to the Game Constants documentation.' }),
    participants: Type.Array(MatchV5ParticipantDtoSchema),
    platformId: Type.String({ description: 'Platform where the match was played.' }),
    queueId: Type.Integer({ description: 'Refer to the Game Constants documentation.' }),
    teams: Type.Array(MatchV5TeamDtoSchema),
    tournamentCode: Type.Optional(
      Type.String({
        description:
          'Tournament code used to generate the match. This field was added to match-v5 in patch 11.13 on June 23rd, 2021.',
      }),
    ),
    gameModeMutators: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'match-v5.InfoDto' },
)

export type MatchV5InfoDto = Static<typeof MatchV5InfoDtoSchema>

export const MatchV5MatchDtoSchema = Type.Object(
  { metadata: MatchV5MetadataDtoSchema, info: MatchV5InfoDtoSchema },
  { ref: 'match-v5.MatchDto' },
)

export type MatchV5MatchDto = Static<typeof MatchV5MatchDtoSchema>

export const MatchV5MetadataTimeLineDtoSchema = Type.Object(
  {
    dataVersion: Type.String({ description: 'Match data version.' }),
    matchId: Type.String({ description: 'Match id.' }),
    participants: Type.Array(Type.String(), { description: 'A list of participant PUUIDs.' }),
  },
  { ref: 'match-v5.MetadataTimeLineDto' },
)

export type MatchV5MetadataTimeLineDto = Static<typeof MatchV5MetadataTimeLineDtoSchema>

export const MatchV5ParticipantTimeLineDtoSchema = Type.Object(
  { participantId: Type.Integer(), puuid: Type.String() },
  { ref: 'match-v5.ParticipantTimeLineDto' },
)

export type MatchV5ParticipantTimeLineDto = Static<typeof MatchV5ParticipantTimeLineDtoSchema>

export const MatchV5PositionDtoSchema = Type.Object(
  { x: Type.Integer(), y: Type.Integer() },
  { ref: 'match-v5.PositionDto' },
)

export type MatchV5PositionDto = Static<typeof MatchV5PositionDtoSchema>

export const MatchV5MatchTimelineVictimDamageSchema = Type.Object(
  {
    basic: Type.Boolean(),
    magicDamage: Type.Integer(),
    name: Type.String(),
    participantId: Type.Integer(),
    physicalDamage: Type.Integer(),
    spellName: Type.String(),
    spellSlot: Type.Integer(),
    trueDamage: Type.Integer(),
    type: Type.String(),
  },
  { ref: 'match-v5.MatchTimelineVictimDamage' },
)

export type MatchV5MatchTimelineVictimDamage = Static<typeof MatchV5MatchTimelineVictimDamageSchema>

export const MatchV5EventsTimeLineDtoSchema = Type.Object(
  {
    timestamp: Type.Integer(),
    realTimestamp: Type.Optional(Type.Integer()),
    type: Type.String(),
    itemId: Type.Optional(Type.Integer()),
    participantId: Type.Optional(Type.Integer()),
    levelUpType: Type.Optional(Type.String()),
    skillSlot: Type.Optional(Type.Integer()),
    creatorId: Type.Optional(Type.Integer()),
    wardType: Type.Optional(Type.String()),
    level: Type.Optional(Type.Integer()),
    assistingParticipantIds: Type.Optional(Type.Array(Type.Integer())),
    bounty: Type.Optional(Type.Integer()),
    killStreakLength: Type.Optional(Type.Integer()),
    killerId: Type.Optional(Type.Integer()),
    position: Type.Optional(MatchV5PositionDtoSchema),
    victimDamageDealt: Type.Optional(Type.Array(MatchV5MatchTimelineVictimDamageSchema)),
    victimDamageReceived: Type.Optional(Type.Array(MatchV5MatchTimelineVictimDamageSchema)),
    victimId: Type.Optional(Type.Integer()),
    killType: Type.Optional(Type.String()),
    laneType: Type.Optional(Type.String()),
    teamId: Type.Optional(Type.Integer()),
    multiKillLength: Type.Optional(Type.Integer()),
    killerTeamId: Type.Optional(Type.Integer()),
    monsterType: Type.Optional(Type.String()),
    monsterSubType: Type.Optional(Type.String()),
    buildingType: Type.Optional(Type.String()),
    towerType: Type.Optional(Type.String()),
    afterId: Type.Optional(Type.Integer()),
    beforeId: Type.Optional(Type.Integer()),
    goldGain: Type.Optional(Type.Integer()),
    gameId: Type.Optional(Type.Integer()),
    winningTeam: Type.Optional(Type.Integer()),
    transformType: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    shutdownBounty: Type.Optional(Type.Integer()),
    actualStartTime: Type.Optional(Type.Integer()),
    featType: Type.Optional(Type.Integer()),
    featValue: Type.Optional(Type.Integer()),
    victimTeamfightDamageDealt: Type.Optional(Type.Array(MatchV5MatchTimelineVictimDamageSchema)),
    victimTeamfightDamageReceived: Type.Optional(
      Type.Array(MatchV5MatchTimelineVictimDamageSchema),
    ),
  },
  { ref: 'match-v5.EventsTimeLineDto' },
)

export type MatchV5EventsTimeLineDto = Static<typeof MatchV5EventsTimeLineDtoSchema>

export const MatchV5ChampionStatsDtoSchema = Type.Object(
  {
    abilityHaste: Type.Optional(Type.Integer()),
    abilityPower: Type.Integer(),
    armor: Type.Integer(),
    armorPen: Type.Integer(),
    armorPenPercent: Type.Integer(),
    attackDamage: Type.Integer(),
    attackSpeed: Type.Integer(),
    bonusArmorPenPercent: Type.Integer(),
    bonusMagicPenPercent: Type.Integer(),
    ccReduction: Type.Integer(),
    cooldownReduction: Type.Integer(),
    health: Type.Integer(),
    healthMax: Type.Integer(),
    healthRegen: Type.Integer(),
    lifesteal: Type.Integer(),
    magicPen: Type.Integer(),
    magicPenPercent: Type.Integer(),
    magicResist: Type.Integer(),
    movementSpeed: Type.Integer(),
    omnivamp: Type.Optional(Type.Integer()),
    physicalVamp: Type.Optional(Type.Integer()),
    power: Type.Integer(),
    powerMax: Type.Integer(),
    powerRegen: Type.Integer(),
    spellVamp: Type.Integer(),
  },
  { ref: 'match-v5.ChampionStatsDto' },
)

export type MatchV5ChampionStatsDto = Static<typeof MatchV5ChampionStatsDtoSchema>

export const MatchV5DamageStatsDtoSchema = Type.Object(
  {
    magicDamageDone: Type.Integer(),
    magicDamageDoneToChampions: Type.Integer(),
    magicDamageTaken: Type.Integer(),
    physicalDamageDone: Type.Integer(),
    physicalDamageDoneToChampions: Type.Integer(),
    physicalDamageTaken: Type.Integer(),
    totalDamageDone: Type.Integer(),
    totalDamageDoneToChampions: Type.Integer(),
    totalDamageTaken: Type.Integer(),
    trueDamageDone: Type.Integer(),
    trueDamageDoneToChampions: Type.Integer(),
    trueDamageTaken: Type.Integer(),
  },
  { ref: 'match-v5.DamageStatsDto' },
)

export type MatchV5DamageStatsDto = Static<typeof MatchV5DamageStatsDtoSchema>

export const MatchV5ParticipantFrameDtoSchema = Type.Object(
  {
    championStats: MatchV5ChampionStatsDtoSchema,
    currentGold: Type.Integer(),
    damageStats: MatchV5DamageStatsDtoSchema,
    goldPerSecond: Type.Integer(),
    jungleMinionsKilled: Type.Integer(),
    level: Type.Integer(),
    minionsKilled: Type.Integer(),
    participantId: Type.Integer(),
    position: MatchV5PositionDtoSchema,
    timeEnemySpentControlled: Type.Integer(),
    totalGold: Type.Integer(),
    xp: Type.Integer(),
  },
  { ref: 'match-v5.ParticipantFrameDto' },
)

export type MatchV5ParticipantFrameDto = Static<typeof MatchV5ParticipantFrameDtoSchema>

export const MatchV5FramesTimeLineDtoSchema = Type.Object(
  {
    events: Type.Array(MatchV5EventsTimeLineDtoSchema),
    participantFrames: Type.Optional(Type.Record(Type.String(), MatchV5ParticipantFrameDtoSchema)),
    timestamp: Type.Integer(),
  },
  { ref: 'match-v5.FramesTimeLineDto' },
)

export type MatchV5FramesTimeLineDto = Static<typeof MatchV5FramesTimeLineDtoSchema>

export const MatchV5InfoTimeLineDtoSchema = Type.Object(
  {
    endOfGameResult: Type.Optional(
      Type.String({ description: 'Refer to indicate if the game ended in termination.' }),
    ),
    frameInterval: Type.Integer(),
    gameId: Type.Optional(Type.Integer()),
    participants: Type.Optional(Type.Array(MatchV5ParticipantTimeLineDtoSchema)),
    frames: Type.Array(MatchV5FramesTimeLineDtoSchema),
  },
  { ref: 'match-v5.InfoTimeLineDto' },
)

export type MatchV5InfoTimeLineDto = Static<typeof MatchV5InfoTimeLineDtoSchema>

export const MatchV5TimelineDtoSchema = Type.Object(
  { metadata: MatchV5MetadataTimeLineDtoSchema, info: MatchV5InfoTimeLineDtoSchema },
  { ref: 'match-v5.TimelineDto' },
)

export type MatchV5TimelineDto = Static<typeof MatchV5TimelineDtoSchema>

export const MatchV5ParticipantFramesDtoSchema = Type.Object(
  { '1-9': MatchV5ParticipantFrameDtoSchema },
  { ref: 'match-v5.ParticipantFramesDto' },
)

export type MatchV5ParticipantFramesDto = Static<typeof MatchV5ParticipantFramesDtoSchema>

export const RiftboundContentV1CardStatsDTOSchema = Type.Object(
  { energy: Type.Integer(), might: Type.Integer(), cost: Type.Integer(), power: Type.Integer() },
  { ref: 'riftbound-content-v1.CardStatsDTO' },
)

export type RiftboundContentV1CardStatsDTO = Static<typeof RiftboundContentV1CardStatsDTOSchema>

export const RiftboundContentV1CardArtDTOSchema = Type.Object(
  { thumbnailURL: Type.String(), fullURL: Type.String(), artist: Type.String() },
  { ref: 'riftbound-content-v1.CardArtDTO' },
)

export type RiftboundContentV1CardArtDTO = Static<typeof RiftboundContentV1CardArtDTOSchema>

export const RiftboundContentV1CardDTOSchema = Type.Object(
  {
    id: Type.String({ description: 'Card ID' }),
    collectorNumber: Type.Integer(),
    set: Type.String(),
    name: Type.String({ description: 'Card Name' }),
    description: Type.String(),
    type: Type.String({ description: 'Card Type' }),
    rarity: Type.String(),
    faction: Type.String(),
    stats: RiftboundContentV1CardStatsDTOSchema,
    art: RiftboundContentV1CardArtDTOSchema,
    flavorText: Type.String(),
    tags: Type.Array(Type.String()),
    subtitle: Type.String(),
    effect: Type.String({ description: 'Optional field' }),
  },
  { ref: 'riftbound-content-v1.CardDTO' },
)

export type RiftboundContentV1CardDTO = Static<typeof RiftboundContentV1CardDTOSchema>

export const RiftboundContentV1SetDTOSchema = Type.Object(
  {
    id: Type.String({ description: 'Set ID' }),
    name: Type.String({ description: 'Set Name' }),
    cards: Type.Array(RiftboundContentV1CardDTOSchema),
  },
  { ref: 'riftbound-content-v1.SetDTO' },
)

export type RiftboundContentV1SetDTO = Static<typeof RiftboundContentV1SetDTOSchema>

export const RiftboundContentV1RiftboundContentDTOSchema = Type.Object(
  {
    game: Type.String({ description: 'Game Name' }),
    version: Type.String({ description: 'Content version' }),
    lastUpdated: Type.String({ description: 'ISO Timestamp of content last update' }),
    sets: Type.Array(RiftboundContentV1SetDTOSchema),
  },
  { ref: 'riftbound-content-v1.RiftboundContentDTO' },
)

export type RiftboundContentV1RiftboundContentDTO = Static<
  typeof RiftboundContentV1RiftboundContentDTOSchema
>

export const SpectatorTftV5BannedChampionSchema = Type.Object(
  {
    pickTurn: Type.Integer({ description: 'The turn during which the champion was banned' }),
    championId: Type.Integer({ description: 'The ID of the banned champion' }),
    teamId: Type.Integer({ description: 'The ID of the team that banned the champion' }),
  },
  { ref: 'spectator-tft-v5.BannedChampion' },
)

export type SpectatorTftV5BannedChampion = Static<typeof SpectatorTftV5BannedChampionSchema>

export const SpectatorTftV5ObserverSchema = Type.Object(
  {
    encryptionKey: Type.String({
      description: 'Key used to decrypt the spectator grid game data for playback',
    }),
  },
  { ref: 'spectator-tft-v5.Observer' },
)

export type SpectatorTftV5Observer = Static<typeof SpectatorTftV5ObserverSchema>

export const SpectatorTftV5PerksSchema = Type.Object(
  {
    perkIds: Type.Array(Type.Integer(), { description: 'IDs of the perks/runes assigned.' }),
    perkStyle: Type.Integer({ description: 'Primary runes path' }),
    perkSubStyle: Type.Integer({ description: 'Secondary runes path' }),
  },
  { ref: 'spectator-tft-v5.Perks' },
)

export type SpectatorTftV5Perks = Static<typeof SpectatorTftV5PerksSchema>

export const SpectatorTftV5GameCustomizationObjectSchema = Type.Object(
  {
    category: Type.String({ description: 'Category identifier for Game Customization' }),
    content: Type.String({ description: 'Game Customization content' }),
  },
  { ref: 'spectator-tft-v5.GameCustomizationObject' },
)

export type SpectatorTftV5GameCustomizationObject = Static<
  typeof SpectatorTftV5GameCustomizationObjectSchema
>

export const SpectatorTftV5CurrentGameParticipantSchema = Type.Object(
  {
    championId: Type.Integer({ description: 'The ID of the champion played by this participant' }),
    perks: Type.Optional(SpectatorTftV5PerksSchema),
    profileIconId: Type.Integer({
      description: 'The ID of the profile icon used by this participant',
    }),
    teamId: Type.Integer({
      description: "The team ID of this participant, indicating the participant's team",
    }),
    puuid: Type.Optional(
      Type.String({
        description: 'The encrypted puuid of this participant. null when the player is anonym.',
      }),
    ),
    spell1Id: Type.Integer({
      description: 'The ID of the first summoner spell used by this participant',
    }),
    spell2Id: Type.Integer({
      description: 'The ID of the second summoner spell used by this participant',
    }),
    gameCustomizationObjects: Type.Array(SpectatorTftV5GameCustomizationObjectSchema, {
      description: 'List of Game Customizations',
    }),
    riotId: Type.Optional(Type.String()),
  },
  { ref: 'spectator-tft-v5.CurrentGameParticipant' },
)

export type SpectatorTftV5CurrentGameParticipant = Static<
  typeof SpectatorTftV5CurrentGameParticipantSchema
>

export const SpectatorTftV5CurrentGameInfoSchema = Type.Object(
  {
    gameId: Type.Integer({ description: 'The ID of the game' }),
    gameType: Type.String({ description: 'The game type' }),
    gameStartTime: Type.Integer({
      description: 'The game start time represented in epoch milliseconds',
    }),
    mapId: Type.Integer({ description: 'The ID of the map' }),
    gameLength: Type.Integer({
      description: 'The amount of time in seconds that has passed since the game started',
    }),
    platformId: Type.String({
      description: 'The ID of the platform on which the game is being played',
    }),
    gameMode: Type.String({ description: 'The game mode' }),
    bannedChampions: Type.Array(SpectatorTftV5BannedChampionSchema, {
      description: 'Banned champion information',
    }),
    gameQueueConfigId: Type.Optional(
      Type.Integer({
        description: 'The queue type (queue types are documented on the Game Constants page)',
      }),
    ),
    observers: SpectatorTftV5ObserverSchema,
    participants: Type.Array(SpectatorTftV5CurrentGameParticipantSchema, {
      description: 'The participant information',
    }),
  },
  { ref: 'spectator-tft-v5.CurrentGameInfo' },
)

export type SpectatorTftV5CurrentGameInfo = Static<typeof SpectatorTftV5CurrentGameInfoSchema>

export const SpectatorV5BannedChampionSchema = Type.Object(
  {
    pickTurn: Type.Integer({ description: 'The turn during which the champion was banned' }),
    championId: Type.Integer({ description: 'The ID of the banned champion' }),
    teamId: Type.Integer({ description: 'The ID of the team that banned the champion' }),
  },
  { ref: 'spectator-v5.BannedChampion' },
)

export type SpectatorV5BannedChampion = Static<typeof SpectatorV5BannedChampionSchema>

export const SpectatorV5ObserverSchema = Type.Object(
  {
    encryptionKey: Type.String({
      description: 'Key used to decrypt the spectator grid game data for playback',
    }),
  },
  { ref: 'spectator-v5.Observer' },
)

export type SpectatorV5Observer = Static<typeof SpectatorV5ObserverSchema>

export const SpectatorV5PerksSchema = Type.Object(
  {
    perkIds: Type.Array(Type.Integer(), { description: 'IDs of the perks/runes assigned.' }),
    perkStyle: Type.Integer({ description: 'Primary runes path' }),
    perkSubStyle: Type.Integer({ description: 'Secondary runes path' }),
  },
  { ref: 'spectator-v5.Perks' },
)

export type SpectatorV5Perks = Static<typeof SpectatorV5PerksSchema>

export const SpectatorV5GameCustomizationObjectSchema = Type.Object(
  {
    category: Type.String({ description: 'Category identifier for Game Customization' }),
    content: Type.String({ description: 'Game Customization content' }),
  },
  { ref: 'spectator-v5.GameCustomizationObject' },
)

export type SpectatorV5GameCustomizationObject = Static<
  typeof SpectatorV5GameCustomizationObjectSchema
>

export const SpectatorV5CurrentGameParticipantSchema = Type.Object(
  {
    championId: Type.Integer({ description: 'The ID of the champion played by this participant' }),
    perks: Type.Optional(SpectatorV5PerksSchema),
    profileIconId: Type.Integer({
      description: 'The ID of the profile icon used by this participant',
    }),
    bot: Type.Boolean({ description: 'Flag indicating whether or not this participant is a bot' }),
    teamId: Type.Integer({
      description: "The team ID of this participant, indicating the participant's team",
    }),
    puuid: Type.Optional(
      Type.String({
        description: 'The encrypted puuid of this participant. null when the player is anonym.',
      }),
    ),
    spell1Id: Type.Integer({
      description: 'The ID of the first summoner spell used by this participant',
    }),
    spell2Id: Type.Integer({
      description: 'The ID of the second summoner spell used by this participant',
    }),
    gameCustomizationObjects: Type.Array(SpectatorV5GameCustomizationObjectSchema, {
      description: 'List of Game Customizations',
    }),
    riotId: Type.Optional(Type.String()),
  },
  { ref: 'spectator-v5.CurrentGameParticipant' },
)

export type SpectatorV5CurrentGameParticipant = Static<
  typeof SpectatorV5CurrentGameParticipantSchema
>

export const SpectatorV5CurrentGameInfoSchema = Type.Object(
  {
    gameId: Type.Integer({ description: 'The ID of the game' }),
    gameType: Type.String({ description: 'The game type' }),
    gameStartTime: Type.Integer({
      description: 'The game start time represented in epoch milliseconds',
    }),
    mapId: Type.Integer({ description: 'The ID of the map' }),
    gameLength: Type.Integer({
      description: 'The amount of time in seconds that has passed since the game started',
    }),
    platformId: Type.String({
      description: 'The ID of the platform on which the game is being played',
    }),
    gameMode: Type.String({ description: 'The game mode' }),
    bannedChampions: Type.Array(SpectatorV5BannedChampionSchema, {
      description: 'Banned champion information',
    }),
    gameQueueConfigId: Type.Optional(
      Type.Integer({
        description: 'The queue type (queue types are documented on the Game Constants page)',
      }),
    ),
    observers: SpectatorV5ObserverSchema,
    participants: Type.Array(SpectatorV5CurrentGameParticipantSchema, {
      description: 'The participant information',
    }),
  },
  { ref: 'spectator-v5.CurrentGameInfo' },
)

export type SpectatorV5CurrentGameInfo = Static<typeof SpectatorV5CurrentGameInfoSchema>

export const SummonerV4SummonerDTOSchema = Type.Object(
  {
    profileIconId: Type.Integer({
      description: 'ID of the summoner icon associated with the summoner.',
    }),
    revisionDate: Type.Integer({
      description:
        'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
    }),
    puuid: Type.String({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
    summonerLevel: Type.Integer({ description: 'Summoner level associated with the summoner.' }),
    id: Type.Optional(
      Type.String({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      }),
    ),
  },
  { ref: 'summoner-v4.SummonerDTO', description: 'represents a summoner' },
)

export type SummonerV4SummonerDTO = Static<typeof SummonerV4SummonerDTOSchema>

export const TftLeagueV1MiniSeriesDTOSchema = Type.Object(
  { losses: Type.Integer(), progress: Type.String(), target: Type.Integer(), wins: Type.Integer() },
  { ref: 'tft-league-v1.MiniSeriesDTO' },
)

export type TftLeagueV1MiniSeriesDTO = Static<typeof TftLeagueV1MiniSeriesDTOSchema>

export const TftLeagueV1LeagueEntryDTOSchema = Type.Object(
  {
    puuid: Type.Optional(
      Type.String({
        description:
          'Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted)',
      }),
    ),
    leagueId: Type.Optional(
      Type.String({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    queueType: Type.String(),
    ratedTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORANGE'),
          Type.Literal('PURPLE'),
          Type.Literal('BLUE'),
          Type.Literal('GREEN'),
          Type.Literal('GRAY'),
        ],
        {
          description:
            'Only included for the RANKED_TFT_TURBO queueType.\n             (Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)',
        },
      ),
    ),
    ratedRating: Type.Optional(
      Type.Integer({ description: 'Only included for the RANKED_TFT_TURBO queueType.' }),
    ),
    tier: Type.Optional(
      Type.String({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    rank: Type.Optional(
      Type.String({
        description:
          "The player's division within a tier. Not included for the RANKED_TFT_TURBO queueType.",
      }),
    ),
    leaguePoints: Type.Optional(
      Type.Integer({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    wins: Type.Integer({ description: 'First placement.' }),
    losses: Type.Integer({ description: 'Second through eighth placement.' }),
    hotStreak: Type.Optional(
      Type.Boolean({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    veteran: Type.Optional(
      Type.Boolean({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    freshBlood: Type.Optional(
      Type.Boolean({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    inactive: Type.Optional(
      Type.Boolean({ description: 'Not included for the RANKED_TFT_TURBO queueType.' }),
    ),
    miniSeries: Type.Optional(TftLeagueV1MiniSeriesDTOSchema),
  },
  { ref: 'tft-league-v1.LeagueEntryDTO' },
)

export type TftLeagueV1LeagueEntryDTO = Static<typeof TftLeagueV1LeagueEntryDTOSchema>

export const TftLeagueV1LeagueItemDTOSchema = Type.Object(
  {
    freshBlood: Type.Boolean(),
    wins: Type.Integer({ description: 'First placement.' }),
    miniSeries: Type.Optional(TftLeagueV1MiniSeriesDTOSchema),
    inactive: Type.Boolean(),
    veteran: Type.Boolean(),
    hotStreak: Type.Boolean(),
    rank: Type.String(),
    leaguePoints: Type.Integer(),
    losses: Type.Integer({ description: 'Second through eighth placement.' }),
    puuid: Type.String({ description: "Player's encrypted puuid." }),
  },
  { ref: 'tft-league-v1.LeagueItemDTO' },
)

export type TftLeagueV1LeagueItemDTO = Static<typeof TftLeagueV1LeagueItemDTOSchema>

export const TftLeagueV1LeagueListDTOSchema = Type.Object(
  {
    leagueId: Type.Optional(Type.String()),
    entries: Type.Array(TftLeagueV1LeagueItemDTOSchema),
    tier: Type.String(),
    name: Type.Optional(Type.String()),
    queue: Type.Optional(Type.String()),
  },
  { ref: 'tft-league-v1.LeagueListDTO' },
)

export type TftLeagueV1LeagueListDTO = Static<typeof TftLeagueV1LeagueListDTOSchema>

export const TftLeagueV1TopRatedLadderEntryDtoSchema = Type.Object(
  {
    puuid: Type.String({ description: "Player's encrypted puuid." }),
    ratedTier: Type.Union(
      [
        Type.Literal('ORANGE'),
        Type.Literal('PURPLE'),
        Type.Literal('BLUE'),
        Type.Literal('GREEN'),
        Type.Literal('GRAY'),
      ],
      { description: '(Legal values:  ORANGE,  PURPLE,  BLUE,  GREEN,  GRAY)' },
    ),
    ratedRating: Type.Integer(),
    wins: Type.Integer({ description: 'First placement.' }),
    previousUpdateLadderPosition: Type.Integer(),
  },
  { ref: 'tft-league-v1.TopRatedLadderEntryDto' },
)

export type TftLeagueV1TopRatedLadderEntryDto = Static<
  typeof TftLeagueV1TopRatedLadderEntryDtoSchema
>

export const TftMatchV1MetadataDtoSchema = Type.Object(
  {
    data_version: Type.String({ description: 'Match data version.' }),
    match_id: Type.String({ description: 'Match id.' }),
    participants: Type.Array(Type.String(), { description: 'A list of participant PUUIDs.' }),
  },
  { ref: 'tft-match-v1.MetadataDto' },
)

export type TftMatchV1MetadataDto = Static<typeof TftMatchV1MetadataDtoSchema>

export const TftMatchV1CompanionDtoSchema = Type.Object(
  {
    content_ID: Type.String(),
    item_ID: Type.Integer(),
    skin_ID: Type.Integer(),
    species: Type.String(),
  },
  { ref: 'tft-match-v1.CompanionDto' },
)

export type TftMatchV1CompanionDto = Static<typeof TftMatchV1CompanionDtoSchema>

export const TftMatchV1TraitDtoSchema = Type.Object(
  {
    name: Type.String({ description: 'Trait name.' }),
    num_units: Type.Integer({ description: 'Number of units with this trait.' }),
    style: Type.Optional(
      Type.Integer({
        description:
          'Current style for this trait. (0 = No style, 1 = Bronze, 2 = Silver, 3 = Gold, 4 = Chromatic)',
      }),
    ),
    tier_current: Type.Integer({ description: 'Current active tier for the trait.' }),
    tier_total: Type.Optional(Type.Integer({ description: 'Total tiers for the trait.' })),
  },
  { ref: 'tft-match-v1.TraitDto' },
)

export type TftMatchV1TraitDto = Static<typeof TftMatchV1TraitDtoSchema>

export const TftMatchV1UnitDtoSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "A list of the unit's items. Please refer to the Teamfight Tactics documentation for item ids.",
      }),
    ),
    character_id: Type.String({
      description: 'This field was introduced in patch 9.22 with data_version 2.',
    }),
    itemNames: Type.Optional(Type.Array(Type.String())),
    chosen: Type.Optional(
      Type.String({
        description:
          'If a unit is chosen as part of the Fates set mechanic, the chosen trait will be indicated by this field. Otherwise this field is excluded from the response.',
      }),
    ),
    name: Type.String({ description: 'Unit name. This field is often left blank.' }),
    rarity: Type.Integer({ description: "Unit rarity. This doesn't equate to the unit cost." }),
    tier: Type.Integer({ description: 'Unit tier.' }),
  },
  { ref: 'tft-match-v1.UnitDto' },
)

export type TftMatchV1UnitDto = Static<typeof TftMatchV1UnitDtoSchema>

export const TftMatchV1ParticipantMissionsDtoSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Integer()),
    DamageDealt: Type.Optional(Type.Integer()),
    DamageDealtToObjectives: Type.Optional(Type.Integer()),
    DamageDealtToTurrets: Type.Optional(Type.Integer()),
    DamageTaken: Type.Optional(Type.Integer()),
    DoubleKills: Type.Optional(Type.Integer()),
    GoldEarned: Type.Optional(Type.Integer()),
    GoldSpent: Type.Optional(Type.Integer()),
    InhibitorsDestroyed: Type.Optional(Type.Integer()),
    Kills: Type.Optional(Type.Integer()),
    LargestKillingSpree: Type.Optional(Type.Integer()),
    LargestMultiKill: Type.Optional(Type.Integer()),
    MagicDamageDealt: Type.Optional(Type.Integer()),
    MagicDamageDealtToChampions: Type.Optional(Type.Integer()),
    NeutralMinionsKilledTeamJungle: Type.Optional(Type.Integer()),
    PhysicalDamageDealt: Type.Optional(Type.Integer()),
    PhysicalDamageTaken: Type.Optional(Type.Integer()),
    PlayerScore0: Type.Optional(Type.Integer()),
    PlayerScore1: Type.Optional(Type.Integer()),
    PlayerScore2: Type.Optional(Type.Integer()),
    PlayerScore3: Type.Optional(Type.Integer()),
    PlayerScore4: Type.Optional(Type.Integer()),
    PlayerScore5: Type.Optional(Type.Integer()),
    PlayerScore6: Type.Optional(Type.Integer()),
    PlayerScore9: Type.Optional(Type.Integer()),
    PlayerScore10: Type.Optional(Type.Integer()),
    PlayerScore11: Type.Optional(Type.Integer()),
    QuadraKills: Type.Optional(Type.Integer()),
    Spell1Casts: Type.Optional(Type.Integer()),
    Spell2Casts: Type.Optional(Type.Integer()),
    Spell3Casts: Type.Optional(Type.Integer()),
    Spell4Casts: Type.Optional(Type.Integer()),
    SummonerSpell1Casts: Type.Optional(Type.Integer()),
    TimeCCOthers: Type.Optional(Type.Integer()),
    TotalMinionsKilled: Type.Optional(Type.Integer()),
    TrueDamageDealtToChampions: Type.Optional(Type.Integer()),
    UnrealKills: Type.Optional(Type.Integer()),
    VisionScore: Type.Optional(Type.Integer()),
    WardsKilled: Type.Optional(Type.Integer()),
    Deaths: Type.Optional(Type.Integer()),
    KillingSprees: Type.Optional(Type.Integer()),
    MagicDamageTaken: Type.Optional(Type.Integer()),
    PentaKills: Type.Optional(Type.Integer()),
    PhysicalDamageDealtToChampions: Type.Optional(Type.Integer()),
    TotalDamageDealtToChampions: Type.Optional(Type.Integer()),
    TripleKills: Type.Optional(Type.Integer()),
    TrueDamageDealt: Type.Optional(Type.Integer()),
    TrueDamageTaken: Type.Optional(Type.Integer()),
  },
  { ref: 'tft-match-v1.ParticipantMissionsDto' },
)

export type TftMatchV1ParticipantMissionsDto = Static<typeof TftMatchV1ParticipantMissionsDtoSchema>

export const TftMatchV1ParticipantDtoSchema = Type.Object(
  {
    companion: TftMatchV1CompanionDtoSchema,
    gold_left: Type.Integer({ description: 'Gold left after participant was eliminated.' }),
    last_round: Type.Integer({
      description:
        'The round the participant was eliminated in. Note: If the player was eliminated in stage 2-1 their last_round would be 5.',
    }),
    level: Type.Integer({
      description: 'Participant Little Legend level. Note: This is not the number of active units.',
    }),
    placement: Type.Integer({ description: 'Participant placement upon elimination.' }),
    players_eliminated: Type.Integer({
      description: 'Number of players the participant eliminated.',
    }),
    puuid: Type.String(),
    riotIdGameName: Type.Optional(Type.String()),
    riotIdTagline: Type.Optional(Type.String()),
    time_eliminated: Type.Number({
      description: 'The number of seconds before the participant was eliminated.',
    }),
    total_damage_to_players: Type.Integer({
      description: 'Damage the participant dealt to other players.',
    }),
    traits: Type.Array(TftMatchV1TraitDtoSchema, {
      description: "A complete list of traits for the participant's active units.",
    }),
    units: Type.Array(TftMatchV1UnitDtoSchema, {
      description: 'A list of active units for the participant.',
    }),
    win: Type.Optional(Type.Boolean()),
    augments: Type.Optional(Type.Array(Type.String())),
    partner_group_id: Type.Optional(Type.Integer()),
    missions: Type.Optional(TftMatchV1ParticipantMissionsDtoSchema),
    skill_tree: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    pve_score: Type.Optional(Type.Integer()),
    pve_wonrun: Type.Optional(Type.Boolean()),
  },
  { ref: 'tft-match-v1.ParticipantDto' },
)

export type TftMatchV1ParticipantDto = Static<typeof TftMatchV1ParticipantDtoSchema>

export const TftMatchV1InfoDtoSchema = Type.Object(
  {
    endOfGameResult: Type.Optional(Type.String()),
    gameCreation: Type.Optional(Type.Integer()),
    gameId: Type.Optional(Type.Integer()),
    game_datetime: Type.Integer({ description: 'Unix timestamp.' }),
    game_length: Type.Number({ description: 'Game length in seconds.' }),
    game_version: Type.String({ description: 'Game client version.' }),
    game_variation: Type.Optional(
      Type.String({
        description:
          'Deprecated. Game variation key. Game variations documented in TFT static data.',
      }),
    ),
    mapId: Type.Optional(Type.Integer()),
    participants: Type.Array(TftMatchV1ParticipantDtoSchema),
    queue_id: Type.Integer({ description: 'Please refer to the League of Legends documentation.' }),
    queueId: Type.Optional(
      Type.Integer({ description: 'Please refer to the League of Legends documentation.' }),
    ),
    tft_game_type: Type.Optional(Type.String()),
    tft_set_core_name: Type.Optional(Type.String()),
    tft_set_number: Type.Integer({ description: 'Teamfight Tactics set number.' }),
  },
  { ref: 'tft-match-v1.InfoDto' },
)

export type TftMatchV1InfoDto = Static<typeof TftMatchV1InfoDtoSchema>

export const TftMatchV1MatchDtoSchema = Type.Object(
  { metadata: TftMatchV1MetadataDtoSchema, info: TftMatchV1InfoDtoSchema },
  { ref: 'tft-match-v1.MatchDto' },
)

export type TftMatchV1MatchDto = Static<typeof TftMatchV1MatchDtoSchema>

export const TftStatusV1ContentDtoSchema = Type.Object(
  { locale: Type.String(), content: Type.String() },
  { ref: 'tft-status-v1.ContentDto' },
)

export type TftStatusV1ContentDto = Static<typeof TftStatusV1ContentDtoSchema>

export const TftStatusV1UpdateDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    author: Type.String(),
    publish: Type.Boolean(),
    publish_locations: Type.Array(
      Type.Union([Type.Literal('riotclient'), Type.Literal('riotstatus'), Type.Literal('game')]),
      { description: '(Legal values: riotclient, riotstatus, game)' },
    ),
    translations: Type.Array(TftStatusV1ContentDtoSchema),
    created_at: Type.String(),
    updated_at: Type.String(),
  },
  { ref: 'tft-status-v1.UpdateDto' },
)

export type TftStatusV1UpdateDto = Static<typeof TftStatusV1UpdateDtoSchema>

export const TftStatusV1StatusDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    maintenance_status: Type.Union(
      [Type.Literal('scheduled'), Type.Literal('in_progress'), Type.Literal('complete')],
      { description: '(Legal values:  scheduled,  in_progress,  complete)' },
    ),
    incident_severity: Type.Union(
      [Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')],
      { description: '(Legal values:  info,  warning,  critical)' },
    ),
    titles: Type.Array(TftStatusV1ContentDtoSchema),
    updates: Type.Array(TftStatusV1UpdateDtoSchema),
    created_at: Type.String(),
    archive_at: Type.String(),
    updated_at: Type.String(),
    platforms: Type.Array(
      Type.Union([
        Type.Literal('windows'),
        Type.Literal('macos'),
        Type.Literal('android'),
        Type.Literal('ios'),
        Type.Literal('ps4'),
        Type.Literal('xbone'),
        Type.Literal('switch'),
      ]),
      { description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' },
    ),
  },
  { ref: 'tft-status-v1.StatusDto' },
)

export type TftStatusV1StatusDto = Static<typeof TftStatusV1StatusDtoSchema>

export const TftStatusV1PlatformDataDtoSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    locales: Type.Array(Type.String()),
    maintenances: Type.Array(TftStatusV1StatusDtoSchema),
    incidents: Type.Array(TftStatusV1StatusDtoSchema),
  },
  { ref: 'tft-status-v1.PlatformDataDto' },
)

export type TftStatusV1PlatformDataDto = Static<typeof TftStatusV1PlatformDataDtoSchema>

export const TftSummonerV1SummonerDTOSchema = Type.Object(
  {
    puuid: Type.String({ description: 'Encrypted PUUID. Exact length of 78 characters.' }),
    profileIconId: Type.Integer({
      description: 'ID of the summoner icon associated with the summoner.',
    }),
    revisionDate: Type.Integer({
      description:
        'Date summoner was last modified specified as epoch milliseconds. The following events will update this timestamp: profile icon change, playing the tutorial or advanced tutorial, finishing a game, summoner name change.',
    }),
    summonerLevel: Type.Integer({ description: 'Summoner level associated with the summoner.' }),
    id: Type.Optional(
      Type.String({
        description:
          'Encrypted summoner ID. This field is deprecated and will be removed. Use `puuid` instead.',
      }),
    ),
  },
  { ref: 'tft-summoner-v1.SummonerDTO', description: 'represents a summoner' },
)

export type TftSummonerV1SummonerDTO = Static<typeof TftSummonerV1SummonerDTOSchema>

export const TournamentStubV5TournamentCodeParametersV5Schema = Type.Object(
  {
    allowedParticipants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
      }),
    ),
    metadata: Type.Optional(
      Type.String({
        description:
          'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
      }),
    ),
    teamSize: Type.Integer({
      minimum: 1,
      maximum: 5,
      description: 'The team size of the game. Valid values are 1-5.',
    }),
    pickType: Type.Union(
      [
        Type.Literal('BLIND_PICK'),
        Type.Literal('DRAFT_MODE'),
        Type.Literal('ALL_RANDOM'),
        Type.Literal('TOURNAMENT_DRAFT'),
      ],
      {
        description:
          'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
      },
    ),
    mapType: Type.Union(
      [
        Type.Literal('SUMMONERS_RIFT'),
        Type.Literal('HOWLING_ABYSS'),
        Type.Literal('LEAGUE_CLASSIC'),
      ],
      {
        description:
          'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
      },
    ),
    spectatorType: Type.Union(
      [Type.Literal('NONE'), Type.Literal('LOBBYONLY'), Type.Literal('ALL')],
      {
        description:
          'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
      },
    ),
    enoughPlayers: Type.Boolean({
      description: 'Checks if allowed participants are enough to make full teams.',
    }),
  },
  { ref: 'tournament-stub-v5.TournamentCodeParametersV5' },
)

export type TournamentStubV5TournamentCodeParametersV5 = Static<
  typeof TournamentStubV5TournamentCodeParametersV5Schema
>

export const TournamentStubV5TournamentCodeV5DTOSchema = Type.Object(
  {
    code: Type.String({ description: 'The tournament code.' }),
    lobbyName: Type.String({ description: 'The lobby name for the tournament code game.' }),
    metaData: Type.String({ description: 'The metadata for tournament code.' }),
    password: Type.String({ description: 'The password for the tournament code game.' }),
    teamSize: Type.Integer({ description: 'The team size for the tournament code game.' }),
    providerId: Type.Integer({ description: "The provider's ID." }),
    pickType: Type.String({ description: 'The pick mode for tournament code game.' }),
    tournamentId: Type.Integer({ description: "The tournament's ID." }),
    id: Type.Integer({ description: "The tournament code's ID." }),
    region: Type.Union(
      [
        Type.Literal('BR'),
        Type.Literal('EUNE'),
        Type.Literal('EUW'),
        Type.Literal('JP'),
        Type.Literal('LAN'),
        Type.Literal('LAS'),
        Type.Literal('NA'),
        Type.Literal('OCE'),
        Type.Literal('PBE'),
        Type.Literal('RU'),
        Type.Literal('TR'),
        Type.Literal('KR'),
      ],
      {
        description:
          "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)",
      },
    ),
    map: Type.String({ description: 'The game map for the tournament code game' }),
    participants: Type.Array(Type.String(), {
      description: 'The puuids of the participants (Encrypted)',
    }),
  },
  { ref: 'tournament-stub-v5.TournamentCodeV5DTO' },
)

export type TournamentStubV5TournamentCodeV5DTO = Static<
  typeof TournamentStubV5TournamentCodeV5DTOSchema
>

export const TournamentStubV5LobbyEventV5DTOSchema = Type.Object(
  {
    timestamp: Type.String({ description: 'Timestamp from the event' }),
    eventType: Type.String({ description: 'The type of event that was triggered' }),
    puuid: Type.String({ description: 'The puuid that triggered the event (Encrypted)' }),
  },
  { ref: 'tournament-stub-v5.LobbyEventV5DTO' },
)

export type TournamentStubV5LobbyEventV5DTO = Static<typeof TournamentStubV5LobbyEventV5DTOSchema>

export const TournamentStubV5LobbyEventV5DTOWrapperSchema = Type.Object(
  { eventList: Type.Array(TournamentStubV5LobbyEventV5DTOSchema) },
  { ref: 'tournament-stub-v5.LobbyEventV5DTOWrapper' },
)

export type TournamentStubV5LobbyEventV5DTOWrapper = Static<
  typeof TournamentStubV5LobbyEventV5DTOWrapperSchema
>

export const TournamentStubV5ProviderRegistrationParametersV5Schema = Type.Object(
  {
    region: Type.Union(
      [
        Type.Literal('BR'),
        Type.Literal('EUNE'),
        Type.Literal('EUW'),
        Type.Literal('JP'),
        Type.Literal('LAN'),
        Type.Literal('LAS'),
        Type.Literal('NA'),
        Type.Literal('OCE'),
        Type.Literal('PBE'),
        Type.Literal('RU'),
        Type.Literal('TR'),
        Type.Literal('KR'),
      ],
      {
        description:
          'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR)',
      },
    ),
    url: Type.String({
      description:
        "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
    }),
  },
  { ref: 'tournament-stub-v5.ProviderRegistrationParametersV5' },
)

export type TournamentStubV5ProviderRegistrationParametersV5 = Static<
  typeof TournamentStubV5ProviderRegistrationParametersV5Schema
>

export const TournamentStubV5TournamentRegistrationParametersV5Schema = Type.Object(
  {
    providerId: Type.Integer({
      description:
        'The provider ID to specify the regional registered provider data to associate this tournament.',
    }),
    name: Type.Optional(Type.String({ description: 'The optional name of the tournament.' })),
  },
  { ref: 'tournament-stub-v5.TournamentRegistrationParametersV5' },
)

export type TournamentStubV5TournamentRegistrationParametersV5 = Static<
  typeof TournamentStubV5TournamentRegistrationParametersV5Schema
>

export const TournamentV5TournamentCodeParametersV5Schema = Type.Object(
  {
    allowedParticipants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
      }),
    ),
    metadata: Type.Optional(
      Type.String({
        description:
          'Optional string that may contain any data in any format, if specified at all. Used to denote any custom information about the game.',
      }),
    ),
    teamSize: Type.Integer({
      minimum: 1,
      maximum: 5,
      description: 'The team size of the game. Valid values are 1-5.',
    }),
    pickType: Type.Union(
      [
        Type.Literal('BLIND_PICK'),
        Type.Literal('DRAFT_MODE'),
        Type.Literal('ALL_RANDOM'),
        Type.Literal('TOURNAMENT_DRAFT'),
      ],
      {
        description:
          'The pick type of the game.\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
      },
    ),
    mapType: Type.Union(
      [
        Type.Literal('SUMMONERS_RIFT'),
        Type.Literal('HOWLING_ABYSS'),
        Type.Literal('LEAGUE_CLASSIC'),
      ],
      {
        description:
          'The map type of the game.\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS,  LEAGUE_CLASSIC)',
      },
    ),
    spectatorType: Type.Union(
      [Type.Literal('NONE'), Type.Literal('LOBBYONLY'), Type.Literal('ALL')],
      {
        description:
          'The spectator type of the game.\n             (Legal values:  NONE,  LOBBYONLY,  ALL)',
      },
    ),
    enoughPlayers: Type.Boolean({
      description: 'Checks if allowed participants are enough to make full teams.',
    }),
  },
  { ref: 'tournament-v5.TournamentCodeParametersV5' },
)

export type TournamentV5TournamentCodeParametersV5 = Static<
  typeof TournamentV5TournamentCodeParametersV5Schema
>

export const TournamentV5TournamentCodeV5DTOSchema = Type.Object(
  {
    id: Type.Integer({ description: "The tournament code's ID." }),
    providerId: Type.Integer({ description: "The provider's ID." }),
    tournamentId: Type.Integer({ description: "The tournament's ID." }),
    code: Type.String({ description: 'The tournament code.' }),
    region: Type.Union(
      [
        Type.Literal('BR'),
        Type.Literal('EUNE'),
        Type.Literal('EUW'),
        Type.Literal('JP'),
        Type.Literal('LAN'),
        Type.Literal('LAS'),
        Type.Literal('NA'),
        Type.Literal('OCE'),
        Type.Literal('PBE'),
        Type.Literal('RU'),
        Type.Literal('TR'),
        Type.Literal('KR'),
        Type.Literal('PH'),
        Type.Literal('SG'),
        Type.Literal('TH'),
        Type.Literal('TW'),
        Type.Literal('VN'),
      ],
      {
        description:
          "The tournament code's region.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)",
      },
    ),
    map: Type.String({ description: 'The game map for the tournament code game' }),
    teamSize: Type.Integer({ description: 'The team size for the tournament code game.' }),
    spectators: Type.String({ description: 'The spectator mode for the tournament code game.' }),
    pickType: Type.String({ description: 'The pick mode for tournament code game.' }),
    lobbyName: Type.String({ description: 'The lobby name for the tournament code game.' }),
    password: Type.String({ description: 'The password for the tournament code game.' }),
    metaData: Type.String({ description: 'The metadata for tournament code.' }),
    participants: Type.Array(Type.String(), {
      description: 'The puuids of the participants (Encrypted)',
    }),
  },
  { ref: 'tournament-v5.TournamentCodeV5DTO' },
)

export type TournamentV5TournamentCodeV5DTO = Static<typeof TournamentV5TournamentCodeV5DTOSchema>

export const TournamentV5TournamentCodeUpdateParametersV5Schema = Type.Object(
  {
    allowedParticipants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional list of encrypted puuids in order to validate the players eligible to join the lobby. NOTE: We currently do not enforce participants at the team level, but rather the aggregate of teamOne and teamTwo. We may add the ability to enforce at the team level in the future.',
      }),
    ),
    pickType: Type.Union(
      [
        Type.Literal('BLIND_PICK'),
        Type.Literal('DRAFT_MODE'),
        Type.Literal('ALL_RANDOM'),
        Type.Literal('TOURNAMENT_DRAFT'),
      ],
      {
        description:
          'The pick type\n             (Legal values:  BLIND_PICK,  DRAFT_MODE,  ALL_RANDOM,  TOURNAMENT_DRAFT)',
      },
    ),
    mapType: Type.Union([Type.Literal('SUMMONERS_RIFT'), Type.Literal('HOWLING_ABYSS')], {
      description: 'The map type\n             (Legal values:  SUMMONERS_RIFT,  HOWLING_ABYSS)',
    }),
    spectatorType: Type.Union(
      [Type.Literal('NONE'), Type.Literal('LOBBYONLY'), Type.Literal('ALL')],
      { description: 'The spectator type\n             (Legal values:  NONE,  LOBBYONLY,  ALL)' },
    ),
  },
  { ref: 'tournament-v5.TournamentCodeUpdateParametersV5' },
)

export type TournamentV5TournamentCodeUpdateParametersV5 = Static<
  typeof TournamentV5TournamentCodeUpdateParametersV5Schema
>

export const TournamentV5TournamentTeamV5Schema = Type.Object(
  { puuid: Type.String({ description: 'Player Unique UUID (Encrypted)' }) },
  { ref: 'tournament-v5.TournamentTeamV5' },
)

export type TournamentV5TournamentTeamV5 = Static<typeof TournamentV5TournamentTeamV5Schema>

export const TournamentV5TournamentGamesV5Schema = Type.Object(
  {
    startTime: Type.Integer(),
    winningTeam: Type.Array(TournamentV5TournamentTeamV5Schema),
    losingTeam: Type.Array(TournamentV5TournamentTeamV5Schema),
    shortCode: Type.String({ description: 'Tournament Code' }),
    metaData: Type.Optional(Type.String({ description: 'Metadata for the TournamentCode' })),
    gameId: Type.Integer(),
    gameName: Type.String(),
    gameType: Type.String(),
    gameMap: Type.Integer({ description: 'Game Map ID' }),
    gameMode: Type.String(),
    region: Type.String({ description: 'Region of the game' }),
  },
  { ref: 'tournament-v5.TournamentGamesV5' },
)

export type TournamentV5TournamentGamesV5 = Static<typeof TournamentV5TournamentGamesV5Schema>

export const TournamentV5LobbyEventV5DTOSchema = Type.Object(
  {
    timestamp: Type.String({ description: 'Timestamp from the event' }),
    eventType: Type.String({ description: 'The type of event that was triggered' }),
    puuid: Type.String({ description: 'The puuid that triggered the event (Encrypted)' }),
  },
  { ref: 'tournament-v5.LobbyEventV5DTO' },
)

export type TournamentV5LobbyEventV5DTO = Static<typeof TournamentV5LobbyEventV5DTOSchema>

export const TournamentV5LobbyEventV5DTOWrapperSchema = Type.Object(
  { eventList: Type.Array(TournamentV5LobbyEventV5DTOSchema) },
  { ref: 'tournament-v5.LobbyEventV5DTOWrapper' },
)

export type TournamentV5LobbyEventV5DTOWrapper = Static<
  typeof TournamentV5LobbyEventV5DTOWrapperSchema
>

export const TournamentV5ProviderRegistrationParametersV5Schema = Type.Object(
  {
    region: Type.Union(
      [
        Type.Literal('BR'),
        Type.Literal('EUNE'),
        Type.Literal('EUW'),
        Type.Literal('JP'),
        Type.Literal('LAN'),
        Type.Literal('LAS'),
        Type.Literal('NA'),
        Type.Literal('OCE'),
        Type.Literal('PBE'),
        Type.Literal('RU'),
        Type.Literal('TR'),
        Type.Literal('KR'),
        Type.Literal('PH'),
        Type.Literal('SG'),
        Type.Literal('TH'),
        Type.Literal('TW'),
        Type.Literal('VN'),
      ],
      {
        description:
          'The region in which the provider will be running tournaments.\n             (Legal values:  BR,  EUNE,  EUW,  JP,  LAN,  LAS,  NA,  OCE,  PBE,  RU,  TR,  KR,  PH,  SG,  TH,  TW,  VN)',
      },
    ),
    url: Type.String({
      description:
        "The provider's callback URL to which tournament game results in this region should be posted. The URL must be well-formed, use the http or https protocol, and use the default port for the protocol (http URLs must use port 80, https URLs must use port 443).",
    }),
  },
  { ref: 'tournament-v5.ProviderRegistrationParametersV5' },
)

export type TournamentV5ProviderRegistrationParametersV5 = Static<
  typeof TournamentV5ProviderRegistrationParametersV5Schema
>

export const TournamentV5TournamentRegistrationParametersV5Schema = Type.Object(
  {
    providerId: Type.Integer({
      description:
        'The provider ID to specify the regional registered provider data to associate this tournament.',
    }),
    name: Type.Optional(Type.String({ description: 'The optional name of the tournament.' })),
  },
  { ref: 'tournament-v5.TournamentRegistrationParametersV5' },
)

export type TournamentV5TournamentRegistrationParametersV5 = Static<
  typeof TournamentV5TournamentRegistrationParametersV5Schema
>

export const ValConsoleMatchV1MatchInfoDtoSchema = Type.Object(
  {
    matchId: Type.String(),
    mapId: Type.String(),
    gameLengthMillis: Type.Optional(Type.Integer()),
    gameStartMillis: Type.Integer(),
    provisioningFlowId: Type.String(),
    isCompleted: Type.Boolean(),
    customGameName: Type.String(),
    queueId: Type.String(),
    gameMode: Type.String(),
    isRanked: Type.Boolean(),
    seasonId: Type.String(),
  },
  { ref: 'val-console-match-v1.MatchInfoDto' },
)

export type ValConsoleMatchV1MatchInfoDto = Static<typeof ValConsoleMatchV1MatchInfoDtoSchema>

export const ValConsoleMatchV1AbilityCastsDtoSchema = Type.Object(
  {
    grenadeCasts: Type.Integer(),
    ability1Casts: Type.Integer(),
    ability2Casts: Type.Integer(),
    ultimateCasts: Type.Integer(),
  },
  { ref: 'val-console-match-v1.AbilityCastsDto' },
)

export type ValConsoleMatchV1AbilityCastsDto = Static<typeof ValConsoleMatchV1AbilityCastsDtoSchema>

export const ValConsoleMatchV1PlayerStatsDtoSchema = Type.Object(
  {
    score: Type.Integer(),
    roundsPlayed: Type.Integer(),
    kills: Type.Integer(),
    deaths: Type.Integer(),
    assists: Type.Integer(),
    playtimeMillis: Type.Integer(),
    abilityCasts: Type.Optional(ValConsoleMatchV1AbilityCastsDtoSchema),
  },
  { ref: 'val-console-match-v1.PlayerStatsDto' },
)

export type ValConsoleMatchV1PlayerStatsDto = Static<typeof ValConsoleMatchV1PlayerStatsDtoSchema>

export const ValConsoleMatchV1PlayerDtoSchema = Type.Object(
  {
    puuid: Type.String(),
    gameName: Type.String(),
    tagLine: Type.String(),
    teamId: Type.String(),
    partyId: Type.String(),
    characterId: Type.Optional(Type.String()),
    stats: Type.Optional(ValConsoleMatchV1PlayerStatsDtoSchema),
    competitiveTier: Type.Integer(),
    playerCard: Type.String(),
    playerTitle: Type.String(),
  },
  { ref: 'val-console-match-v1.PlayerDto' },
)

export type ValConsoleMatchV1PlayerDto = Static<typeof ValConsoleMatchV1PlayerDtoSchema>

export const ValConsoleMatchV1CoachDtoSchema = Type.Object(
  { puuid: Type.String(), teamId: Type.String() },
  { ref: 'val-console-match-v1.CoachDto' },
)

export type ValConsoleMatchV1CoachDto = Static<typeof ValConsoleMatchV1CoachDtoSchema>

export const ValConsoleMatchV1TeamDtoSchema = Type.Object(
  {
    teamId: Type.String({
      description:
        'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
    }),
    won: Type.Boolean(),
    roundsPlayed: Type.Integer(),
    roundsWon: Type.Integer(),
    numPoints: Type.Integer({ description: 'Team points scored. Number of kills in deathmatch.' }),
  },
  { ref: 'val-console-match-v1.TeamDto' },
)

export type ValConsoleMatchV1TeamDto = Static<typeof ValConsoleMatchV1TeamDtoSchema>

export const ValConsoleMatchV1LocationDtoSchema = Type.Object(
  { x: Type.Integer(), y: Type.Integer() },
  { ref: 'val-console-match-v1.LocationDto' },
)

export type ValConsoleMatchV1LocationDto = Static<typeof ValConsoleMatchV1LocationDtoSchema>

export const ValConsoleMatchV1PlayerLocationsDtoSchema = Type.Object(
  {
    puuid: Type.String(),
    viewRadians: Type.Number(),
    location: ValConsoleMatchV1LocationDtoSchema,
  },
  { ref: 'val-console-match-v1.PlayerLocationsDto' },
)

export type ValConsoleMatchV1PlayerLocationsDto = Static<
  typeof ValConsoleMatchV1PlayerLocationsDtoSchema
>

export const ValConsoleMatchV1FinishingDamageDtoSchema = Type.Object(
  { damageType: Type.String(), damageItem: Type.String(), isSecondaryFireMode: Type.Boolean() },
  { ref: 'val-console-match-v1.FinishingDamageDto' },
)

export type ValConsoleMatchV1FinishingDamageDto = Static<
  typeof ValConsoleMatchV1FinishingDamageDtoSchema
>

export const ValConsoleMatchV1KillDtoSchema = Type.Object(
  {
    timeSinceGameStartMillis: Type.Integer(),
    timeSinceRoundStartMillis: Type.Integer(),
    killer: Type.String({ description: 'PUUID' }),
    victim: Type.String({ description: 'PUUID' }),
    victimLocation: ValConsoleMatchV1LocationDtoSchema,
    assistants: Type.Array(Type.String(), { description: 'List of PUUIDs' }),
    playerLocations: Type.Array(ValConsoleMatchV1PlayerLocationsDtoSchema),
    finishingDamage: ValConsoleMatchV1FinishingDamageDtoSchema,
  },
  { ref: 'val-console-match-v1.KillDto' },
)

export type ValConsoleMatchV1KillDto = Static<typeof ValConsoleMatchV1KillDtoSchema>

export const ValConsoleMatchV1DamageDtoSchema = Type.Object(
  {
    receiver: Type.String({ description: 'PUUID' }),
    damage: Type.Integer(),
    legshots: Type.Integer(),
    bodyshots: Type.Integer(),
    headshots: Type.Integer(),
  },
  { ref: 'val-console-match-v1.DamageDto' },
)

export type ValConsoleMatchV1DamageDto = Static<typeof ValConsoleMatchV1DamageDtoSchema>

export const ValConsoleMatchV1EconomyDtoSchema = Type.Object(
  {
    loadoutValue: Type.Integer(),
    weapon: Type.String(),
    armor: Type.String(),
    remaining: Type.Integer(),
    spent: Type.Integer(),
  },
  { ref: 'val-console-match-v1.EconomyDto' },
)

export type ValConsoleMatchV1EconomyDto = Static<typeof ValConsoleMatchV1EconomyDtoSchema>

export const ValConsoleMatchV1AbilityDtoSchema = Type.Object(
  {
    grenadeEffects: Type.Optional(Type.String()),
    ability1Effects: Type.Optional(Type.String()),
    ability2Effects: Type.Optional(Type.String()),
    ultimateEffects: Type.Optional(Type.String()),
  },
  { ref: 'val-console-match-v1.AbilityDto' },
)

export type ValConsoleMatchV1AbilityDto = Static<typeof ValConsoleMatchV1AbilityDtoSchema>

export const ValConsoleMatchV1PlayerRoundStatsDtoSchema = Type.Object(
  {
    puuid: Type.String(),
    kills: Type.Array(ValConsoleMatchV1KillDtoSchema),
    damage: Type.Array(ValConsoleMatchV1DamageDtoSchema),
    score: Type.Integer(),
    economy: ValConsoleMatchV1EconomyDtoSchema,
    ability: ValConsoleMatchV1AbilityDtoSchema,
  },
  { ref: 'val-console-match-v1.PlayerRoundStatsDto' },
)

export type ValConsoleMatchV1PlayerRoundStatsDto = Static<
  typeof ValConsoleMatchV1PlayerRoundStatsDtoSchema
>

export const ValConsoleMatchV1RoundResultDtoSchema = Type.Object(
  {
    roundNum: Type.Integer(),
    roundResult: Type.String(),
    roundCeremony: Type.String(),
    winningTeam: Type.String(),
    bombPlanter: Type.Optional(Type.String({ description: 'PUUID of player' })),
    bombDefuser: Type.Optional(Type.String({ description: 'PUUID of player' })),
    plantRoundTime: Type.Integer(),
    plantPlayerLocations: Type.Optional(Type.Array(ValConsoleMatchV1PlayerLocationsDtoSchema)),
    plantLocation: ValConsoleMatchV1LocationDtoSchema,
    plantSite: Type.String(),
    defuseRoundTime: Type.Integer(),
    defusePlayerLocations: Type.Optional(Type.Array(ValConsoleMatchV1PlayerLocationsDtoSchema)),
    defuseLocation: ValConsoleMatchV1LocationDtoSchema,
    playerStats: Type.Array(ValConsoleMatchV1PlayerRoundStatsDtoSchema),
    roundResultCode: Type.String(),
  },
  { ref: 'val-console-match-v1.RoundResultDto' },
)

export type ValConsoleMatchV1RoundResultDto = Static<typeof ValConsoleMatchV1RoundResultDtoSchema>

export const ValConsoleMatchV1MatchDtoSchema = Type.Object(
  {
    matchInfo: ValConsoleMatchV1MatchInfoDtoSchema,
    players: Type.Array(ValConsoleMatchV1PlayerDtoSchema),
    coaches: Type.Array(ValConsoleMatchV1CoachDtoSchema),
    teams: Type.Optional(Type.Array(ValConsoleMatchV1TeamDtoSchema)),
    roundResults: Type.Optional(Type.Array(ValConsoleMatchV1RoundResultDtoSchema)),
  },
  { ref: 'val-console-match-v1.MatchDto' },
)

export type ValConsoleMatchV1MatchDto = Static<typeof ValConsoleMatchV1MatchDtoSchema>

export const ValConsoleMatchV1MatchlistEntryDtoSchema = Type.Object(
  { matchId: Type.String(), gameStartTimeMillis: Type.Integer(), queueId: Type.String() },
  { ref: 'val-console-match-v1.MatchlistEntryDto' },
)

export type ValConsoleMatchV1MatchlistEntryDto = Static<
  typeof ValConsoleMatchV1MatchlistEntryDtoSchema
>

export const ValConsoleMatchV1MatchlistDtoSchema = Type.Object(
  { puuid: Type.String(), history: Type.Array(ValConsoleMatchV1MatchlistEntryDtoSchema) },
  { ref: 'val-console-match-v1.MatchlistDto' },
)

export type ValConsoleMatchV1MatchlistDto = Static<typeof ValConsoleMatchV1MatchlistDtoSchema>

export const ValConsoleMatchV1RecentMatchesDtoSchema = Type.Object(
  {
    currentTime: Type.Integer(),
    matchIds: Type.Array(Type.String(), { description: 'A list of recent match ids.' }),
  },
  { ref: 'val-console-match-v1.RecentMatchesDto' },
)

export type ValConsoleMatchV1RecentMatchesDto = Static<
  typeof ValConsoleMatchV1RecentMatchesDtoSchema
>

export const ValConsoleRankedV1PlayerDtoSchema = Type.Object(
  {
    puuid: Type.Optional(
      Type.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    gameName: Type.Optional(
      Type.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    tagLine: Type.Optional(
      Type.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    leaderboardRank: Type.Integer(),
    rankedRating: Type.Integer(),
    numberOfWins: Type.Integer(),
  },
  { ref: 'val-console-ranked-v1.PlayerDto' },
)

export type ValConsoleRankedV1PlayerDto = Static<typeof ValConsoleRankedV1PlayerDtoSchema>

export const ValConsoleRankedV1TierDtoSchema = Type.Object(
  {},
  { ref: 'val-console-ranked-v1.TierDto', description: 'UNKNOWN TYPE.' },
)

export type ValConsoleRankedV1TierDto = Static<typeof ValConsoleRankedV1TierDtoSchema>

export const ValConsoleRankedV1LeaderboardDtoSchema = Type.Object(
  {
    actId: Type.String({
      description:
        'The act id for the given leaderboard. Act ids can be found using the val-content API.',
    }),
    totalPlayers: Type.Integer({ description: 'The total number of players in the leaderboard.' }),
    query: Type.Optional(Type.String()),
    shard: Type.String({ description: 'The shard for the given leaderboard.' }),
    players: Type.Array(ValConsoleRankedV1PlayerDtoSchema),
    tierDetails: Type.Optional(Type.Array(ValConsoleRankedV1TierDtoSchema)),
  },
  { ref: 'val-console-ranked-v1.LeaderboardDto' },
)

export type ValConsoleRankedV1LeaderboardDto = Static<typeof ValConsoleRankedV1LeaderboardDtoSchema>

export const ValContentV1LocalizedNamesDtoSchema = Type.Object(
  {
    'ar-AE': Type.String(),
    'de-DE': Type.String(),
    'en-GB': Type.Optional(Type.String()),
    'en-US': Type.String(),
    'es-ES': Type.String(),
    'es-MX': Type.String(),
    'fr-FR': Type.String(),
    'id-ID': Type.String(),
    'it-IT': Type.String(),
    'ja-JP': Type.String(),
    'ko-KR': Type.String(),
    'pl-PL': Type.String(),
    'pt-BR': Type.String(),
    'ru-RU': Type.String(),
    'th-TH': Type.String(),
    'tr-TR': Type.String(),
    'vi-VN': Type.String(),
    'zh-CN': Type.String(),
    'zh-TW': Type.String(),
  },
  { ref: 'val-content-v1.LocalizedNamesDto' },
)

export type ValContentV1LocalizedNamesDto = Static<typeof ValContentV1LocalizedNamesDtoSchema>

export const ValContentV1ContentItemDtoSchema = Type.Object(
  {
    name: Type.String(),
    localizedNames: Type.Optional(ValContentV1LocalizedNamesDtoSchema),
    id: Type.String(),
    assetName: Type.String(),
    assetPath: Type.Optional(
      Type.String({
        description:
          'This field is only included for maps and game modes. These values are used in the match response.',
      }),
    ),
  },
  { ref: 'val-content-v1.ContentItemDto' },
)

export type ValContentV1ContentItemDto = Static<typeof ValContentV1ContentItemDtoSchema>

export const ValContentV1ActDtoSchema = Type.Object(
  {
    name: Type.String(),
    localizedNames: Type.Optional(ValContentV1LocalizedNamesDtoSchema),
    id: Type.String(),
    isActive: Type.Boolean(),
    parentId: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'val-content-v1.ActDto' },
)

export type ValContentV1ActDto = Static<typeof ValContentV1ActDtoSchema>

export const ValContentV1ContentDtoSchema = Type.Object(
  {
    version: Type.String(),
    characters: Type.Array(ValContentV1ContentItemDtoSchema),
    maps: Type.Array(ValContentV1ContentItemDtoSchema),
    chromas: Type.Array(ValContentV1ContentItemDtoSchema),
    skins: Type.Array(ValContentV1ContentItemDtoSchema),
    skinLevels: Type.Array(ValContentV1ContentItemDtoSchema),
    equips: Type.Array(ValContentV1ContentItemDtoSchema),
    gameModes: Type.Array(ValContentV1ContentItemDtoSchema),
    sprays: Type.Array(ValContentV1ContentItemDtoSchema),
    sprayLevels: Type.Array(ValContentV1ContentItemDtoSchema),
    charms: Type.Array(ValContentV1ContentItemDtoSchema),
    charmLevels: Type.Array(ValContentV1ContentItemDtoSchema),
    playerCards: Type.Array(ValContentV1ContentItemDtoSchema),
    playerTitles: Type.Array(ValContentV1ContentItemDtoSchema),
    acts: Type.Array(ValContentV1ActDtoSchema),
    ceremonies: Type.Optional(Type.Array(ValContentV1ContentItemDtoSchema)),
    totems: Type.Optional(Type.Array(ValContentV1ContentItemDtoSchema)),
  },
  { ref: 'val-content-v1.ContentDto' },
)

export type ValContentV1ContentDto = Static<typeof ValContentV1ContentDtoSchema>

export const ValMatchV1MatchInfoDtoSchema = Type.Object(
  {
    matchId: Type.String(),
    mapId: Type.String(),
    gameVersion: Type.String(),
    gameLengthMillis: Type.Optional(Type.Integer()),
    region: Type.String(),
    gameStartMillis: Type.Integer(),
    provisioningFlowId: Type.String(),
    isCompleted: Type.Boolean(),
    customGameName: Type.String(),
    queueId: Type.String(),
    gameMode: Type.String(),
    isRanked: Type.Boolean(),
    seasonId: Type.String(),
    premierMatchInfo: Type.Object({}),
  },
  { ref: 'val-match-v1.MatchInfoDto' },
)

export type ValMatchV1MatchInfoDto = Static<typeof ValMatchV1MatchInfoDtoSchema>

export const ValMatchV1AbilityCastsDtoSchema = Type.Object(
  {
    grenadeCasts: Type.Integer(),
    ability1Casts: Type.Integer(),
    ability2Casts: Type.Integer(),
    ultimateCasts: Type.Integer(),
  },
  { ref: 'val-match-v1.AbilityCastsDto' },
)

export type ValMatchV1AbilityCastsDto = Static<typeof ValMatchV1AbilityCastsDtoSchema>

export const ValMatchV1PlayerStatsDtoSchema = Type.Object(
  {
    score: Type.Integer(),
    roundsPlayed: Type.Integer(),
    kills: Type.Integer(),
    deaths: Type.Integer(),
    assists: Type.Integer(),
    playtimeMillis: Type.Integer(),
    abilityCasts: Type.Optional(ValMatchV1AbilityCastsDtoSchema),
  },
  { ref: 'val-match-v1.PlayerStatsDto' },
)

export type ValMatchV1PlayerStatsDto = Static<typeof ValMatchV1PlayerStatsDtoSchema>

export const ValMatchV1PlayerDtoSchema = Type.Object(
  {
    puuid: Type.String(),
    gameName: Type.String(),
    tagLine: Type.String(),
    teamId: Type.String(),
    partyId: Type.String(),
    characterId: Type.Optional(Type.String()),
    stats: Type.Optional(ValMatchV1PlayerStatsDtoSchema),
    competitiveTier: Type.Integer(),
    isObserver: Type.Boolean(),
    playerCard: Type.String(),
    playerTitle: Type.String(),
    accountLevel: Type.Integer(),
  },
  { ref: 'val-match-v1.PlayerDto' },
)

export type ValMatchV1PlayerDto = Static<typeof ValMatchV1PlayerDtoSchema>

export const ValMatchV1CoachDtoSchema = Type.Object(
  { puuid: Type.String(), teamId: Type.String() },
  { ref: 'val-match-v1.CoachDto' },
)

export type ValMatchV1CoachDto = Static<typeof ValMatchV1CoachDtoSchema>

export const ValMatchV1TeamDtoSchema = Type.Object(
  {
    teamId: Type.String({
      description:
        'This is an arbitrary string. Red and Blue in bomb modes. The puuid of the player in deathmatch.',
    }),
    won: Type.Boolean(),
    roundsPlayed: Type.Integer(),
    roundsWon: Type.Integer(),
    numPoints: Type.Integer({ description: 'Team points scored. Number of kills in deathmatch.' }),
  },
  { ref: 'val-match-v1.TeamDto' },
)

export type ValMatchV1TeamDto = Static<typeof ValMatchV1TeamDtoSchema>

export const ValMatchV1LocationDtoSchema = Type.Object(
  { x: Type.Integer(), y: Type.Integer() },
  { ref: 'val-match-v1.LocationDto' },
)

export type ValMatchV1LocationDto = Static<typeof ValMatchV1LocationDtoSchema>

export const ValMatchV1PlayerLocationsDtoSchema = Type.Object(
  { puuid: Type.String(), viewRadians: Type.Number(), location: ValMatchV1LocationDtoSchema },
  { ref: 'val-match-v1.PlayerLocationsDto' },
)

export type ValMatchV1PlayerLocationsDto = Static<typeof ValMatchV1PlayerLocationsDtoSchema>

export const ValMatchV1FinishingDamageDtoSchema = Type.Object(
  { damageType: Type.String(), damageItem: Type.String(), isSecondaryFireMode: Type.Boolean() },
  { ref: 'val-match-v1.FinishingDamageDto' },
)

export type ValMatchV1FinishingDamageDto = Static<typeof ValMatchV1FinishingDamageDtoSchema>

export const ValMatchV1KillDtoSchema = Type.Object(
  {
    timeSinceGameStartMillis: Type.Integer(),
    timeSinceRoundStartMillis: Type.Integer(),
    killer: Type.String({ description: 'PUUID' }),
    victim: Type.String({ description: 'PUUID' }),
    victimLocation: ValMatchV1LocationDtoSchema,
    assistants: Type.Array(Type.String(), { description: 'List of PUUIDs' }),
    playerLocations: Type.Array(ValMatchV1PlayerLocationsDtoSchema),
    finishingDamage: ValMatchV1FinishingDamageDtoSchema,
  },
  { ref: 'val-match-v1.KillDto' },
)

export type ValMatchV1KillDto = Static<typeof ValMatchV1KillDtoSchema>

export const ValMatchV1DamageDtoSchema = Type.Object(
  {
    receiver: Type.String({ description: 'PUUID' }),
    damage: Type.Integer(),
    legshots: Type.Integer(),
    bodyshots: Type.Integer(),
    headshots: Type.Integer(),
  },
  { ref: 'val-match-v1.DamageDto' },
)

export type ValMatchV1DamageDto = Static<typeof ValMatchV1DamageDtoSchema>

export const ValMatchV1EconomyDtoSchema = Type.Object(
  {
    loadoutValue: Type.Integer(),
    weapon: Type.String(),
    armor: Type.String(),
    remaining: Type.Integer(),
    spent: Type.Integer(),
  },
  { ref: 'val-match-v1.EconomyDto' },
)

export type ValMatchV1EconomyDto = Static<typeof ValMatchV1EconomyDtoSchema>

export const ValMatchV1AbilityDtoSchema = Type.Object(
  {
    grenadeEffects: Type.Optional(Type.String()),
    ability1Effects: Type.Optional(Type.String()),
    ability2Effects: Type.Optional(Type.String()),
    ultimateEffects: Type.Optional(Type.String()),
  },
  { ref: 'val-match-v1.AbilityDto' },
)

export type ValMatchV1AbilityDto = Static<typeof ValMatchV1AbilityDtoSchema>

export const ValMatchV1PlayerRoundStatsDtoSchema = Type.Object(
  {
    puuid: Type.String(),
    kills: Type.Array(ValMatchV1KillDtoSchema),
    damage: Type.Array(ValMatchV1DamageDtoSchema),
    score: Type.Integer(),
    economy: ValMatchV1EconomyDtoSchema,
    ability: ValMatchV1AbilityDtoSchema,
  },
  { ref: 'val-match-v1.PlayerRoundStatsDto' },
)

export type ValMatchV1PlayerRoundStatsDto = Static<typeof ValMatchV1PlayerRoundStatsDtoSchema>

export const ValMatchV1RoundResultDtoSchema = Type.Object(
  {
    roundNum: Type.Integer(),
    roundResult: Type.String(),
    roundCeremony: Type.String(),
    winningTeam: Type.String(),
    winningTeamRole: Type.String(),
    bombPlanter: Type.Optional(Type.String({ description: 'PUUID of player' })),
    bombDefuser: Type.Optional(Type.String({ description: 'PUUID of player' })),
    plantRoundTime: Type.Integer(),
    plantPlayerLocations: Type.Optional(Type.Array(ValMatchV1PlayerLocationsDtoSchema)),
    plantLocation: ValMatchV1LocationDtoSchema,
    plantSite: Type.String(),
    defuseRoundTime: Type.Integer(),
    defusePlayerLocations: Type.Optional(Type.Array(ValMatchV1PlayerLocationsDtoSchema)),
    defuseLocation: ValMatchV1LocationDtoSchema,
    playerStats: Type.Array(ValMatchV1PlayerRoundStatsDtoSchema),
    roundResultCode: Type.String(),
  },
  { ref: 'val-match-v1.RoundResultDto' },
)

export type ValMatchV1RoundResultDto = Static<typeof ValMatchV1RoundResultDtoSchema>

export const ValMatchV1MatchDtoSchema = Type.Object(
  {
    matchInfo: ValMatchV1MatchInfoDtoSchema,
    players: Type.Array(ValMatchV1PlayerDtoSchema),
    coaches: Type.Array(ValMatchV1CoachDtoSchema),
    teams: Type.Optional(Type.Array(ValMatchV1TeamDtoSchema)),
    roundResults: Type.Optional(Type.Array(ValMatchV1RoundResultDtoSchema)),
  },
  { ref: 'val-match-v1.MatchDto' },
)

export type ValMatchV1MatchDto = Static<typeof ValMatchV1MatchDtoSchema>

export const ValMatchV1MatchlistEntryDtoSchema = Type.Object(
  { matchId: Type.String(), gameStartTimeMillis: Type.Integer(), queueId: Type.String() },
  { ref: 'val-match-v1.MatchlistEntryDto' },
)

export type ValMatchV1MatchlistEntryDto = Static<typeof ValMatchV1MatchlistEntryDtoSchema>

export const ValMatchV1MatchlistDtoSchema = Type.Object(
  { puuid: Type.String(), history: Type.Array(ValMatchV1MatchlistEntryDtoSchema) },
  { ref: 'val-match-v1.MatchlistDto' },
)

export type ValMatchV1MatchlistDto = Static<typeof ValMatchV1MatchlistDtoSchema>

export const ValMatchV1RecentMatchesDtoSchema = Type.Object(
  {
    currentTime: Type.Integer(),
    matchIds: Type.Array(Type.String(), { description: 'A list of recent match ids.' }),
  },
  { ref: 'val-match-v1.RecentMatchesDto' },
)

export type ValMatchV1RecentMatchesDto = Static<typeof ValMatchV1RecentMatchesDtoSchema>

export const ValRankedV1PlayerDtoSchema = Type.Object(
  {
    puuid: Type.Optional(
      Type.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    gameName: Type.Optional(
      Type.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    tagLine: Type.Optional(
      Type.String({ description: 'This field may be omitted if the player has been anonymized.' }),
    ),
    leaderboardRank: Type.Integer(),
    rankedRating: Type.Integer(),
    numberOfWins: Type.Integer(),
    competitiveTier: Type.Optional(Type.Integer()),
    prefix: Type.Optional(Type.String()),
    premierRosterType: Type.String(),
  },
  { ref: 'val-ranked-v1.PlayerDto' },
)

export type ValRankedV1PlayerDto = Static<typeof ValRankedV1PlayerDtoSchema>

export const ValRankedV1TierDetailDtoSchema = Type.Object(
  {
    rankedRatingThreshold: Type.Integer(),
    startingPage: Type.Integer(),
    startingIndex: Type.Integer(),
  },
  { ref: 'val-ranked-v1.TierDetailDto' },
)

export type ValRankedV1TierDetailDto = Static<typeof ValRankedV1TierDetailDtoSchema>

export const ValRankedV1LeaderboardDtoSchema = Type.Object(
  {
    shard: Type.String({ description: 'The shard for the given leaderboard.' }),
    actId: Type.String({
      description:
        'The act id for the given leaderboard. Act ids can be found using the val-content API.',
    }),
    totalPlayers: Type.Integer({ description: 'The total number of players in the leaderboard.' }),
    players: Type.Array(ValRankedV1PlayerDtoSchema),
    immortalStartingPage: Type.Optional(Type.Integer()),
    immortalStartingIndex: Type.Optional(Type.Integer()),
    topTierRRThreshold: Type.Optional(Type.Integer()),
    tierDetails: Type.Optional(Type.Record(Type.String(), ValRankedV1TierDetailDtoSchema)),
    startIndex: Type.Optional(Type.Integer()),
    query: Type.Optional(Type.String()),
  },
  { ref: 'val-ranked-v1.LeaderboardDto' },
)

export type ValRankedV1LeaderboardDto = Static<typeof ValRankedV1LeaderboardDtoSchema>

export const ValStatusV1ContentDtoSchema = Type.Object(
  { locale: Type.String(), content: Type.String() },
  { ref: 'val-status-v1.ContentDto' },
)

export type ValStatusV1ContentDto = Static<typeof ValStatusV1ContentDtoSchema>

export const ValStatusV1UpdateDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    author: Type.String(),
    publish: Type.Boolean(),
    publish_locations: Type.Array(
      Type.Union([Type.Literal('riotclient'), Type.Literal('riotstatus'), Type.Literal('game')]),
      { description: '(Legal values: riotclient, riotstatus, game)' },
    ),
    translations: Type.Array(ValStatusV1ContentDtoSchema),
    created_at: Type.String(),
    updated_at: Type.String(),
  },
  { ref: 'val-status-v1.UpdateDto' },
)

export type ValStatusV1UpdateDto = Static<typeof ValStatusV1UpdateDtoSchema>

export const ValStatusV1StatusDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    maintenance_status: Type.Union(
      [Type.Literal('scheduled'), Type.Literal('in_progress'), Type.Literal('complete')],
      { description: '(Legal values:  scheduled,  in_progress,  complete)' },
    ),
    incident_severity: Type.Union(
      [Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')],
      { description: '(Legal values:  info,  warning,  critical)' },
    ),
    titles: Type.Array(ValStatusV1ContentDtoSchema),
    updates: Type.Array(ValStatusV1UpdateDtoSchema),
    created_at: Type.String(),
    archive_at: Type.String(),
    updated_at: Type.String(),
    platforms: Type.Array(
      Type.Union([
        Type.Literal('windows'),
        Type.Literal('macos'),
        Type.Literal('android'),
        Type.Literal('ios'),
        Type.Literal('ps4'),
        Type.Literal('xbone'),
        Type.Literal('switch'),
      ]),
      { description: '(Legal values: windows, macos, android, ios, ps4, xbone, switch)' },
    ),
  },
  { ref: 'val-status-v1.StatusDto' },
)

export type ValStatusV1StatusDto = Static<typeof ValStatusV1StatusDtoSchema>

export const ValStatusV1PlatformDataDtoSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    locales: Type.Array(Type.String()),
    maintenances: Type.Array(ValStatusV1StatusDtoSchema),
    incidents: Type.Array(ValStatusV1StatusDtoSchema),
  },
  { ref: 'val-status-v1.PlatformDataDto' },
)

export type ValStatusV1PlatformDataDto = Static<typeof ValStatusV1PlatformDataDtoSchema>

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

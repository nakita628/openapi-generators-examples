import * as v from 'valibot'

export const AreaSchema = v.pipe(
  v.partial(
    v.object({
      AreaId: v.pipe(v.number(), v.integer()),
      CountryCode: v.nullable(v.string()),
      Name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Area' }),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const GameSchema = v.pipe(
  v.partial(
    v.object({
      BestOf: v.nullable(v.string()),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      DrawMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      GameId: v.pipe(v.number(), v.integer()),
      Group: v.nullable(v.string()),
      IsClosed: v.nullable(v.boolean()),
      PointSpread: v.nullable(v.number()),
      RoundId: v.pipe(v.number(), v.integer()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      Status: v.nullable(v.string()),
      TeamAId: v.nullable(v.pipe(v.number(), v.integer())),
      TeamAKey: v.nullable(v.string()),
      TeamAMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      TeamAName: v.nullable(v.string()),
      TeamAPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
      TeamAScore: v.nullable(v.pipe(v.number(), v.integer())),
      TeamBId: v.nullable(v.pipe(v.number(), v.integer())),
      TeamBKey: v.nullable(v.string()),
      TeamBMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      TeamBName: v.nullable(v.string()),
      TeamBPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
      TeamBScore: v.nullable(v.pipe(v.number(), v.integer())),
      Updated: v.nullable(v.string()),
      UpdatedUtc: v.nullable(v.string()),
      VenueId: v.nullable(v.pipe(v.number(), v.integer())),
      VenueType: v.nullable(v.string()),
      Week: v.nullable(v.pipe(v.number(), v.integer())),
      Winner: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Game' }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const ChampionInfoSchema = v.pipe(
  v.partial(
    v.object({
      ChampionId: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      Title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ChampionInfo' }),
)

export type ChampionInfo = v.InferOutput<typeof ChampionInfoSchema>

export const MatchBanSchema = v.pipe(
  v.partial(
    v.object({
      Champion: ChampionInfoSchema,
      ChampionId: v.nullable(v.pipe(v.number(), v.integer())),
      MatchId: v.pipe(v.number(), v.integer()),
      TeamId: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'MatchBan' }),
)

export type MatchBan = v.InferOutput<typeof MatchBanSchema>

export const ItemSchema = v.pipe(
  v.partial(
    v.object({
      GoldBase: v.pipe(v.number(), v.integer()),
      GoldSell: v.pipe(v.number(), v.integer()),
      GoldTotal: v.pipe(v.number(), v.integer()),
      ItemId: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const SpellSchema = v.pipe(
  v.partial(v.object({ Name: v.nullable(v.string()), SpellId: v.pipe(v.number(), v.integer()) })),
  v.metadata({ ref: 'Spell' }),
)

export type Spell = v.InferOutput<typeof SpellSchema>

export const PlayerMatchSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      Champion: ChampionInfoSchema,
      ChampionId: v.nullable(v.pipe(v.number(), v.integer())),
      ChampionLevel: v.nullable(v.pipe(v.number(), v.integer())),
      CombatPlayerScore: v.nullable(v.number()),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      Deaths: v.nullable(v.number()),
      DoubleKills: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      GameId: v.pipe(v.number(), v.integer()),
      Games: v.pipe(v.number(), v.integer()),
      GoldEarned: v.nullable(v.number()),
      GoldSpent: v.nullable(v.number()),
      InhibitorKills: v.nullable(v.number()),
      IsClosed: v.boolean(),
      Items: v.array(ItemSchema),
      KillingSpree: v.nullable(v.number()),
      Kills: v.nullable(v.number()),
      Lane: v.nullable(v.string()),
      LargestCriticalStrike: v.nullable(v.number()),
      LargestKillingSpree: v.nullable(v.number()),
      LargestMultiKill: v.nullable(v.number()),
      LongestTimeSpentLiving: v.nullable(v.number()),
      MagicDamageDealt: v.nullable(v.number()),
      MagicDamageDealtToChampions: v.nullable(v.number()),
      MagicDamageTaken: v.nullable(v.number()),
      MatchId: v.pipe(v.number(), v.integer()),
      MatchName: v.nullable(v.string()),
      Matches: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      NeutralMinionsKIlled: v.nullable(v.number()),
      NeutralMinionsKIlledTeamJungle: v.nullable(v.number()),
      NeutralMinionsKilledEnemyJungle: v.nullable(v.number()),
      ObjectivePlayerScore: v.nullable(v.number()),
      Opponent: v.nullable(v.string()),
      OpponentId: v.pipe(v.number(), v.integer()),
      PentaKills: v.nullable(v.number()),
      PhysicalDamageDealt: v.nullable(v.number()),
      PhysicalDamageDealtToChampions: v.nullable(v.number()),
      PhysicalDamageTaken: v.nullable(v.number()),
      PlayerId: v.pipe(v.number(), v.integer()),
      Position: v.nullable(v.string()),
      QuadraKills: v.nullable(v.number()),
      Role: v.nullable(v.string()),
      SightWardsBoughtInGame: v.nullable(v.number()),
      Spells: v.array(SpellSchema),
      Team: v.nullable(v.string()),
      TeamId: v.nullable(v.pipe(v.number(), v.integer())),
      TenKillsOrAssists: v.nullable(v.number()),
      TotalDamageDealt: v.nullable(v.number()),
      TotalDamageDealtToChampions: v.nullable(v.number()),
      TotalDamageTaken: v.nullable(v.number()),
      TotalHeal: v.nullable(v.number()),
      TotalMinionsKilled: v.nullable(v.number()),
      TotalPlayerScore: v.nullable(v.number()),
      TotalTimeCrowdControlDealt: v.nullable(v.number()),
      TotalUnitsHealed: v.nullable(v.number()),
      TripleKills: v.nullable(v.number()),
      TrueDamageDealt: v.nullable(v.number()),
      TrueDamageDealtToChampions: v.nullable(v.number()),
      TrueDamageTaken: v.nullable(v.number()),
      TurretKills: v.nullable(v.number()),
      UnrealKills: v.nullable(v.number()),
      Updated: v.nullable(v.string()),
      VisionWardsBoughtInGame: v.nullable(v.number()),
      WardsKilled: v.nullable(v.number()),
      WardsPlaced: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'PlayerMatch' }),
)

export type PlayerMatch = v.InferOutput<typeof PlayerMatchSchema>

export const TeamMatchSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      CombatPlayerScore: v.nullable(v.number()),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      Deaths: v.nullable(v.number()),
      DoubleKills: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      FirstBaron: v.nullable(v.number()),
      FirstBlood: v.nullable(v.number()),
      FirstDragon: v.nullable(v.number()),
      FirstInhibitor: v.nullable(v.number()),
      FirstRiftHerald: v.nullable(v.number()),
      FirstTower: v.nullable(v.number()),
      GameId: v.pipe(v.number(), v.integer()),
      Games: v.pipe(v.number(), v.integer()),
      GoldEarned: v.nullable(v.number()),
      GoldSpent: v.nullable(v.number()),
      InhibitorKills: v.nullable(v.number()),
      IsClosed: v.boolean(),
      KillingSpree: v.nullable(v.number()),
      Kills: v.nullable(v.number()),
      LargestCriticalStrike: v.nullable(v.number()),
      LargestKillingSpree: v.nullable(v.number()),
      LargestMultiKill: v.nullable(v.number()),
      LongestTimeSpentLiving: v.nullable(v.number()),
      MagicDamageDealt: v.nullable(v.number()),
      MagicDamageDealtToChampions: v.nullable(v.number()),
      MagicDamageTaken: v.nullable(v.number()),
      MatchName: v.nullable(v.string()),
      Matches: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      NeutralMinionsKIlled: v.nullable(v.number()),
      NeutralMinionsKIlledTeamJungle: v.nullable(v.number()),
      NeutralMinionsKilledEnemyJungle: v.nullable(v.number()),
      ObjectivePlayerScore: v.nullable(v.number()),
      Opponent: v.nullable(v.string()),
      OpponentId: v.pipe(v.number(), v.integer()),
      PentaKills: v.nullable(v.number()),
      PhysicalDamageDealt: v.nullable(v.number()),
      PhysicalDamageDealtToChampions: v.nullable(v.number()),
      PhysicalDamageTaken: v.nullable(v.number()),
      PlayerId: v.pipe(v.number(), v.integer()),
      Position: v.nullable(v.string()),
      QuadraKills: v.nullable(v.number()),
      SightWardsBoughtInGame: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamId: v.nullable(v.pipe(v.number(), v.integer())),
      TenKillsOrAssists: v.nullable(v.number()),
      TotalDamageDealt: v.nullable(v.number()),
      TotalDamageDealtToChampions: v.nullable(v.number()),
      TotalDamageTaken: v.nullable(v.number()),
      TotalHeal: v.nullable(v.number()),
      TotalMinionsKilled: v.nullable(v.number()),
      TotalPlayerScore: v.nullable(v.number()),
      TotalTimeCrowdControlDealt: v.nullable(v.number()),
      TotalUnitsHealed: v.nullable(v.number()),
      TripleKills: v.nullable(v.number()),
      TrueDamageDealt: v.nullable(v.number()),
      TrueDamageDealtToChampions: v.nullable(v.number()),
      TrueDamageTaken: v.nullable(v.number()),
      TurretKills: v.nullable(v.number()),
      UnrealKills: v.nullable(v.number()),
      Updated: v.nullable(v.string()),
      VisionWardsBoughtInGame: v.nullable(v.number()),
      WardsKilled: v.nullable(v.number()),
      WardsPlaced: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'TeamMatch' }),
)

export type TeamMatch = v.InferOutput<typeof TeamMatchSchema>

export const MatchSchema = v.pipe(
  v.partial(
    v.object({
      GameId: v.pipe(v.number(), v.integer()),
      GameVersion: v.nullable(v.string()),
      MapName: v.nullable(v.string()),
      MatchBans: v.array(MatchBanSchema),
      Number: v.pipe(v.number(), v.integer()),
      PlayerMatches: v.array(PlayerMatchSchema),
      TeamMatches: v.array(TeamMatchSchema),
      WinningTeamId: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'Match' }),
)

export type Match = v.InferOutput<typeof MatchSchema>

export const PlayerGameSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      CombatPlayerScore: v.nullable(v.number()),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      Deaths: v.nullable(v.number()),
      DoubleKills: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      GameId: v.pipe(v.number(), v.integer()),
      Games: v.pipe(v.number(), v.integer()),
      GoldEarned: v.nullable(v.number()),
      GoldSpent: v.nullable(v.number()),
      InhibitorKills: v.nullable(v.number()),
      IsClosed: v.boolean(),
      KillingSpree: v.nullable(v.number()),
      Kills: v.nullable(v.number()),
      LargestCriticalStrike: v.nullable(v.number()),
      LargestKillingSpree: v.nullable(v.number()),
      LargestMultiKill: v.nullable(v.number()),
      LongestTimeSpentLiving: v.nullable(v.number()),
      MagicDamageDealt: v.nullable(v.number()),
      MagicDamageDealtToChampions: v.nullable(v.number()),
      MagicDamageTaken: v.nullable(v.number()),
      MatchName: v.nullable(v.string()),
      Matches: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      NeutralMinionsKIlled: v.nullable(v.number()),
      NeutralMinionsKIlledTeamJungle: v.nullable(v.number()),
      NeutralMinionsKilledEnemyJungle: v.nullable(v.number()),
      ObjectivePlayerScore: v.nullable(v.number()),
      Opponent: v.nullable(v.string()),
      OpponentId: v.pipe(v.number(), v.integer()),
      PentaKills: v.nullable(v.number()),
      PhysicalDamageDealt: v.nullable(v.number()),
      PhysicalDamageDealtToChampions: v.nullable(v.number()),
      PhysicalDamageTaken: v.nullable(v.number()),
      PlayerId: v.pipe(v.number(), v.integer()),
      Position: v.nullable(v.string()),
      QuadraKills: v.nullable(v.number()),
      SightWardsBoughtInGame: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamId: v.nullable(v.pipe(v.number(), v.integer())),
      TenKillsOrAssists: v.nullable(v.number()),
      TotalDamageDealt: v.nullable(v.number()),
      TotalDamageDealtToChampions: v.nullable(v.number()),
      TotalDamageTaken: v.nullable(v.number()),
      TotalHeal: v.nullable(v.number()),
      TotalMinionsKilled: v.nullable(v.number()),
      TotalPlayerScore: v.nullable(v.number()),
      TotalTimeCrowdControlDealt: v.nullable(v.number()),
      TotalUnitsHealed: v.nullable(v.number()),
      TripleKills: v.nullable(v.number()),
      TrueDamageDealt: v.nullable(v.number()),
      TrueDamageDealtToChampions: v.nullable(v.number()),
      TrueDamageTaken: v.nullable(v.number()),
      TurretKills: v.nullable(v.number()),
      UnrealKills: v.nullable(v.number()),
      Updated: v.nullable(v.string()),
      VisionWardsBoughtInGame: v.nullable(v.number()),
      WardsKilled: v.nullable(v.number()),
      WardsPlaced: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'PlayerGame' }),
)

export type PlayerGame = v.InferOutput<typeof PlayerGameSchema>

export const TeamGameSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      CombatPlayerScore: v.nullable(v.number()),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      Deaths: v.nullable(v.number()),
      DoubleKills: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      FirstBaron: v.nullable(v.number()),
      FirstBlood: v.nullable(v.number()),
      FirstDragon: v.nullable(v.number()),
      FirstInhibitor: v.nullable(v.number()),
      FirstRiftHerald: v.nullable(v.number()),
      FirstTower: v.nullable(v.number()),
      GameId: v.pipe(v.number(), v.integer()),
      Games: v.pipe(v.number(), v.integer()),
      GoldEarned: v.nullable(v.number()),
      GoldSpent: v.nullable(v.number()),
      InhibitorKills: v.nullable(v.number()),
      IsClosed: v.boolean(),
      KillingSpree: v.nullable(v.number()),
      Kills: v.nullable(v.number()),
      LargestCriticalStrike: v.nullable(v.number()),
      LargestKillingSpree: v.nullable(v.number()),
      LargestMultiKill: v.nullable(v.number()),
      LongestTimeSpentLiving: v.nullable(v.number()),
      MagicDamageDealt: v.nullable(v.number()),
      MagicDamageDealtToChampions: v.nullable(v.number()),
      MagicDamageTaken: v.nullable(v.number()),
      MatchName: v.nullable(v.string()),
      Matches: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      NeutralMinionsKIlled: v.nullable(v.number()),
      NeutralMinionsKIlledTeamJungle: v.nullable(v.number()),
      NeutralMinionsKilledEnemyJungle: v.nullable(v.number()),
      ObjectivePlayerScore: v.nullable(v.number()),
      Opponent: v.nullable(v.string()),
      OpponentId: v.pipe(v.number(), v.integer()),
      PentaKills: v.nullable(v.number()),
      PhysicalDamageDealt: v.nullable(v.number()),
      PhysicalDamageDealtToChampions: v.nullable(v.number()),
      PhysicalDamageTaken: v.nullable(v.number()),
      PlayerId: v.pipe(v.number(), v.integer()),
      Position: v.nullable(v.string()),
      QuadraKills: v.nullable(v.number()),
      SightWardsBoughtInGame: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamId: v.nullable(v.pipe(v.number(), v.integer())),
      TenKillsOrAssists: v.nullable(v.number()),
      TotalDamageDealt: v.nullable(v.number()),
      TotalDamageDealtToChampions: v.nullable(v.number()),
      TotalDamageTaken: v.nullable(v.number()),
      TotalHeal: v.nullable(v.number()),
      TotalMinionsKilled: v.nullable(v.number()),
      TotalPlayerScore: v.nullable(v.number()),
      TotalTimeCrowdControlDealt: v.nullable(v.number()),
      TotalUnitsHealed: v.nullable(v.number()),
      TripleKills: v.nullable(v.number()),
      TrueDamageDealt: v.nullable(v.number()),
      TrueDamageDealtToChampions: v.nullable(v.number()),
      TrueDamageTaken: v.nullable(v.number()),
      TurretKills: v.nullable(v.number()),
      UnrealKills: v.nullable(v.number()),
      Updated: v.nullable(v.string()),
      VisionWardsBoughtInGame: v.nullable(v.number()),
      WardsKilled: v.nullable(v.number()),
      WardsPlaced: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'TeamGame' }),
)

export type TeamGame = v.InferOutput<typeof TeamGameSchema>

export const BoxScoreSchema = v.pipe(
  v.partial(
    v.object({
      Game: GameSchema,
      Matches: v.array(MatchSchema),
      PlayerGames: v.array(PlayerGameSchema),
      TeamGames: v.array(TeamGameSchema),
    }),
  ),
  v.metadata({ ref: 'BoxScore' }),
)

export type BoxScore = v.InferOutput<typeof BoxScoreSchema>

export const ChampionSchema = v.pipe(
  v.partial(
    v.object({
      Armor: v.number(),
      ArmorPerLevel: v.number(),
      Attack: v.number(),
      AttackDamage: v.number(),
      AttackDamagePerLevel: v.number(),
      AttackRange: v.number(),
      AttackSpeedOffset: v.number(),
      ChampionId: v.pipe(v.number(), v.integer()),
      Defense: v.number(),
      Difficulty: v.number(),
      Hp: v.number(),
      HpRegen: v.number(),
      HpRegenPerLevel: v.number(),
      HpUpPerLevel: v.number(),
      Magic: v.number(),
      MoveSpeed: v.number(),
      Mp: v.number(),
      MpRegen: v.number(),
      MpRegenPerLevel: v.number(),
      MpUpPerLevel: v.number(),
      Name: v.nullable(v.string()),
      SpellBlock: v.number(),
      SpellBlockPerLevel: v.number(),
      Title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Champion' }),
)

export type Champion = v.InferOutput<typeof ChampionSchema>

export const RoundSchema = v.pipe(
  v.partial(
    v.object({
      CurrentRound: v.boolean(),
      CurrentWeek: v.nullable(v.pipe(v.number(), v.integer())),
      EndDate: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      RoundId: v.pipe(v.number(), v.integer()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonId: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      StartDate: v.nullable(v.string()),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Round' }),
)

export type Round = v.InferOutput<typeof RoundSchema>

export const SeasonSchema = v.pipe(
  v.partial(
    v.object({
      CompetitionId: v.pipe(v.number(), v.integer()),
      CompetitionName: v.nullable(v.string()),
      CurrentSeason: v.boolean(),
      EndDate: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Rounds: v.array(RoundSchema),
      Season: v.pipe(v.number(), v.integer()),
      SeasonId: v.pipe(v.number(), v.integer()),
      StartDate: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Season' }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const CompetitionSchema = v.pipe(
  v.partial(
    v.object({
      AreaId: v.pipe(v.number(), v.integer()),
      AreaName: v.nullable(v.string()),
      CompetitionId: v.pipe(v.number(), v.integer()),
      Format: v.nullable(v.string()),
      Gender: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      PlayerStatsCoverage: v.nullable(v.boolean()),
      Seasons: v.array(SeasonSchema),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Competition' }),
)

export type Competition = v.InferOutput<typeof CompetitionSchema>

export const PlayerSchema = v.pipe(
  v.partial(
    v.object({
      BirthCity: v.nullable(v.string()),
      BirthCountry: v.nullable(v.string()),
      BirthDate: v.nullable(v.string()),
      CommonName: v.nullable(v.string()),
      FirstName: v.nullable(v.string()),
      Gender: v.nullable(v.string()),
      LastName: v.nullable(v.string()),
      MatchName: v.nullable(v.string()),
      Nationality: v.nullable(v.string()),
      PlayerId: v.pipe(v.number(), v.integer()),
      Position: v.nullable(v.string()),
      Updated: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Player' }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const TeamDetailSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      AreaId: v.nullable(v.pipe(v.number(), v.integer())),
      AreaName: v.nullable(v.string()),
      Email: v.nullable(v.string()),
      Facebook: v.nullable(v.string()),
      Founded: v.nullable(v.pipe(v.number(), v.integer())),
      Gender: v.nullable(v.string()),
      Instagram: v.nullable(v.string()),
      Key: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Players: v.array(PlayerSchema),
      PrimaryColor: v.nullable(v.string()),
      QuaternaryColor: v.nullable(v.string()),
      SecondaryColor: v.nullable(v.string()),
      ShortName: v.nullable(v.string()),
      TeamId: v.pipe(v.number(), v.integer()),
      TertiaryColor: v.nullable(v.string()),
      Twitter: v.nullable(v.string()),
      Type: v.nullable(v.string()),
      Website: v.nullable(v.string()),
      YouTube: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TeamDetail' }),
)

export type TeamDetail = v.InferOutput<typeof TeamDetailSchema>

export const CompetitionDetailSchema = v.pipe(
  v.partial(
    v.object({
      AreaId: v.pipe(v.number(), v.integer()),
      AreaName: v.nullable(v.string()),
      CompetitionId: v.pipe(v.number(), v.integer()),
      CurrentSeason: SeasonSchema,
      Format: v.nullable(v.string()),
      Games: v.array(GameSchema),
      Gender: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      PlayerStatsCoverage: v.nullable(v.boolean()),
      Seasons: v.array(SeasonSchema),
      Teams: v.array(TeamDetailSchema),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CompetitionDetail' }),
)

export type CompetitionDetail = v.InferOutput<typeof CompetitionDetailSchema>

export const MembershipSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      EndDate: v.nullable(v.string()),
      MembershipId: v.pipe(v.number(), v.integer()),
      PlayerId: v.pipe(v.number(), v.integer()),
      PlayerName: v.nullable(v.string()),
      StartDate: v.nullable(v.string()),
      TeamArea: v.nullable(v.string()),
      TeamId: v.pipe(v.number(), v.integer()),
      TeamName: v.nullable(v.string()),
      Updated: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Membership' }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const TeamSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      AreaId: v.nullable(v.pipe(v.number(), v.integer())),
      AreaName: v.nullable(v.string()),
      Email: v.nullable(v.string()),
      Facebook: v.nullable(v.string()),
      Founded: v.nullable(v.pipe(v.number(), v.integer())),
      Gender: v.nullable(v.string()),
      Instagram: v.nullable(v.string()),
      Key: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      PrimaryColor: v.nullable(v.string()),
      QuaternaryColor: v.nullable(v.string()),
      SecondaryColor: v.nullable(v.string()),
      ShortName: v.nullable(v.string()),
      TeamId: v.pipe(v.number(), v.integer()),
      TertiaryColor: v.nullable(v.string()),
      Twitter: v.nullable(v.string()),
      Type: v.nullable(v.string()),
      Website: v.nullable(v.string()),
      YouTube: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const SeasonTeamSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      Gender: v.nullable(v.string()),
      SeasonId: v.pipe(v.number(), v.integer()),
      SeasonTeamId: v.pipe(v.number(), v.integer()),
      Team: TeamSchema,
      TeamId: v.pipe(v.number(), v.integer()),
      TeamName: v.nullable(v.string()),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SeasonTeam' }),
)

export type SeasonTeam = v.InferOutput<typeof SeasonTeamSchema>

export const StandingSchema = v.pipe(
  v.partial(
    v.object({
      Games: v.pipe(v.number(), v.integer()),
      Group: v.nullable(v.string()),
      Losses: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      Order: v.nullable(v.pipe(v.number(), v.integer())),
      Points: v.pipe(v.number(), v.integer()),
      RoundId: v.pipe(v.number(), v.integer()),
      ScoreAgainst: v.pipe(v.number(), v.integer()),
      ScoreDifference: v.pipe(v.number(), v.integer()),
      ScoreFor: v.pipe(v.number(), v.integer()),
      StandingId: v.pipe(v.number(), v.integer()),
      TeamId: v.pipe(v.number(), v.integer()),
      Wins: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Standing' }),
)

export type Standing = v.InferOutput<typeof StandingSchema>

export const VenueSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.nullable(v.string()),
      Capacity: v.nullable(v.pipe(v.number(), v.integer())),
      City: v.nullable(v.string()),
      Country: v.nullable(v.string()),
      GeoLat: v.nullable(v.number()),
      GeoLong: v.nullable(v.number()),
      Name: v.nullable(v.string()),
      Nickname1: v.nullable(v.string()),
      Nickname2: v.nullable(v.string()),
      Open: v.boolean(),
      Opened: v.nullable(v.pipe(v.number(), v.integer())),
      VenueId: v.pipe(v.number(), v.integer()),
      Zip: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Venue' }),
)

export type Venue = v.InferOutput<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

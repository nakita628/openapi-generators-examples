import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AreaSchema = type({
  'AreaId?': 'number.integer',
  'CountryCode?': 'string | null',
  'Name?': 'string | null',
})

export type Area = typeof AreaSchema.infer

export const GameSchema = type({
  'BestOf?': 'string | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DrawMoneyLine?': 'number.integer | null',
  'GameId?': 'number.integer',
  'Group?': 'string | null',
  'IsClosed?': 'boolean | null',
  'PointSpread?': 'number | null',
  'RoundId?': 'number.integer',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Status?': 'string | null',
  'TeamAId?': 'number.integer | null',
  'TeamAKey?': 'string | null',
  'TeamAMoneyLine?': 'number.integer | null',
  'TeamAName?': 'string | null',
  'TeamAPointSpreadPayout?': 'number.integer | null',
  'TeamAScore?': 'number.integer | null',
  'TeamBId?': 'number.integer | null',
  'TeamBKey?': 'string | null',
  'TeamBMoneyLine?': 'number.integer | null',
  'TeamBName?': 'string | null',
  'TeamBPointSpreadPayout?': 'number.integer | null',
  'TeamBScore?': 'number.integer | null',
  'Updated?': 'string | null',
  'UpdatedUtc?': 'string | null',
  'VenueId?': 'number.integer | null',
  'VenueType?': 'string | null',
  'Week?': 'number.integer | null',
  'Winner?': 'string | null',
})

export type Game = typeof GameSchema.infer

export const ChampionInfoSchema = type({
  'ChampionId?': 'number.integer',
  'Name?': 'string | null',
  'Title?': 'string | null',
})

export type ChampionInfo = typeof ChampionInfoSchema.infer

export const MatchBanSchema = type({
  'Champion?': ChampionInfoSchema,
  'ChampionId?': 'number.integer | null',
  'MatchId?': 'number.integer',
  'TeamId?': 'number.integer',
})

export type MatchBan = typeof MatchBanSchema.infer

export const ItemSchema = type({
  'GoldBase?': 'number.integer',
  'GoldSell?': 'number.integer',
  'GoldTotal?': 'number.integer',
  'ItemId?': 'number.integer',
  'Name?': 'string | null',
})

export type Item = typeof ItemSchema.infer

export const SpellSchema = type({ 'Name?': 'string | null', 'SpellId?': 'number.integer' })

export type Spell = typeof SpellSchema.infer

export const PlayerMatchSchema = type({
  'Assists?': 'number | null',
  'Champion?': ChampionInfoSchema,
  'ChampionId?': 'number.integer | null',
  'ChampionLevel?': 'number.integer | null',
  'CombatPlayerScore?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'Deaths?': 'number | null',
  'DoubleKills?': 'number | null',
  'FantasyPoints?': 'number | null',
  'GameId?': 'number.integer',
  'Games?': 'number.integer',
  'GoldEarned?': 'number | null',
  'GoldSpent?': 'number | null',
  'InhibitorKills?': 'number | null',
  'IsClosed?': 'boolean',
  'Items?': type(ItemSchema).array(),
  'KillingSpree?': 'number | null',
  'Kills?': 'number | null',
  'Lane?': 'string | null',
  'LargestCriticalStrike?': 'number | null',
  'LargestKillingSpree?': 'number | null',
  'LargestMultiKill?': 'number | null',
  'LongestTimeSpentLiving?': 'number | null',
  'MagicDamageDealt?': 'number | null',
  'MagicDamageDealtToChampions?': 'number | null',
  'MagicDamageTaken?': 'number | null',
  'MatchId?': 'number.integer',
  'MatchName?': 'string | null',
  'Matches?': 'number.integer',
  'Name?': 'string | null',
  'NeutralMinionsKIlled?': 'number | null',
  'NeutralMinionsKIlledTeamJungle?': 'number | null',
  'NeutralMinionsKilledEnemyJungle?': 'number | null',
  'ObjectivePlayerScore?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentId?': 'number.integer',
  'PentaKills?': 'number | null',
  'PhysicalDamageDealt?': 'number | null',
  'PhysicalDamageDealtToChampions?': 'number | null',
  'PhysicalDamageTaken?': 'number | null',
  'PlayerId?': 'number.integer',
  'Position?': 'string | null',
  'QuadraKills?': 'number | null',
  'Role?': 'string | null',
  'SightWardsBoughtInGame?': 'number | null',
  'Spells?': type(SpellSchema).array(),
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'TenKillsOrAssists?': 'number | null',
  'TotalDamageDealt?': 'number | null',
  'TotalDamageDealtToChampions?': 'number | null',
  'TotalDamageTaken?': 'number | null',
  'TotalHeal?': 'number | null',
  'TotalMinionsKilled?': 'number | null',
  'TotalPlayerScore?': 'number | null',
  'TotalTimeCrowdControlDealt?': 'number | null',
  'TotalUnitsHealed?': 'number | null',
  'TripleKills?': 'number | null',
  'TrueDamageDealt?': 'number | null',
  'TrueDamageDealtToChampions?': 'number | null',
  'TrueDamageTaken?': 'number | null',
  'TurretKills?': 'number | null',
  'UnrealKills?': 'number | null',
  'Updated?': 'string | null',
  'VisionWardsBoughtInGame?': 'number | null',
  'WardsKilled?': 'number | null',
  'WardsPlaced?': 'number | null',
})

export type PlayerMatch = typeof PlayerMatchSchema.infer

export const TeamMatchSchema = type({
  'Assists?': 'number | null',
  'CombatPlayerScore?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'Deaths?': 'number | null',
  'DoubleKills?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FirstBaron?': 'number | null',
  'FirstBlood?': 'number | null',
  'FirstDragon?': 'number | null',
  'FirstInhibitor?': 'number | null',
  'FirstRiftHerald?': 'number | null',
  'FirstTower?': 'number | null',
  'GameId?': 'number.integer',
  'Games?': 'number.integer',
  'GoldEarned?': 'number | null',
  'GoldSpent?': 'number | null',
  'InhibitorKills?': 'number | null',
  'IsClosed?': 'boolean',
  'KillingSpree?': 'number | null',
  'Kills?': 'number | null',
  'LargestCriticalStrike?': 'number | null',
  'LargestKillingSpree?': 'number | null',
  'LargestMultiKill?': 'number | null',
  'LongestTimeSpentLiving?': 'number | null',
  'MagicDamageDealt?': 'number | null',
  'MagicDamageDealtToChampions?': 'number | null',
  'MagicDamageTaken?': 'number | null',
  'MatchName?': 'string | null',
  'Matches?': 'number.integer',
  'Name?': 'string | null',
  'NeutralMinionsKIlled?': 'number | null',
  'NeutralMinionsKIlledTeamJungle?': 'number | null',
  'NeutralMinionsKilledEnemyJungle?': 'number | null',
  'ObjectivePlayerScore?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentId?': 'number.integer',
  'PentaKills?': 'number | null',
  'PhysicalDamageDealt?': 'number | null',
  'PhysicalDamageDealtToChampions?': 'number | null',
  'PhysicalDamageTaken?': 'number | null',
  'PlayerId?': 'number.integer',
  'Position?': 'string | null',
  'QuadraKills?': 'number | null',
  'SightWardsBoughtInGame?': 'number | null',
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'TenKillsOrAssists?': 'number | null',
  'TotalDamageDealt?': 'number | null',
  'TotalDamageDealtToChampions?': 'number | null',
  'TotalDamageTaken?': 'number | null',
  'TotalHeal?': 'number | null',
  'TotalMinionsKilled?': 'number | null',
  'TotalPlayerScore?': 'number | null',
  'TotalTimeCrowdControlDealt?': 'number | null',
  'TotalUnitsHealed?': 'number | null',
  'TripleKills?': 'number | null',
  'TrueDamageDealt?': 'number | null',
  'TrueDamageDealtToChampions?': 'number | null',
  'TrueDamageTaken?': 'number | null',
  'TurretKills?': 'number | null',
  'UnrealKills?': 'number | null',
  'Updated?': 'string | null',
  'VisionWardsBoughtInGame?': 'number | null',
  'WardsKilled?': 'number | null',
  'WardsPlaced?': 'number | null',
})

export type TeamMatch = typeof TeamMatchSchema.infer

export const MatchSchema = type({
  'GameId?': 'number.integer',
  'GameVersion?': 'string | null',
  'MapName?': 'string | null',
  'MatchBans?': type(MatchBanSchema).array(),
  'Number?': 'number.integer',
  'PlayerMatches?': type(PlayerMatchSchema).array(),
  'TeamMatches?': type(TeamMatchSchema).array(),
  'WinningTeamId?': 'number.integer | null',
})

export type Match = typeof MatchSchema.infer

export const PlayerGameSchema = type({
  'Assists?': 'number | null',
  'CombatPlayerScore?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'Deaths?': 'number | null',
  'DoubleKills?': 'number | null',
  'FantasyPoints?': 'number | null',
  'GameId?': 'number.integer',
  'Games?': 'number.integer',
  'GoldEarned?': 'number | null',
  'GoldSpent?': 'number | null',
  'InhibitorKills?': 'number | null',
  'IsClosed?': 'boolean',
  'KillingSpree?': 'number | null',
  'Kills?': 'number | null',
  'LargestCriticalStrike?': 'number | null',
  'LargestKillingSpree?': 'number | null',
  'LargestMultiKill?': 'number | null',
  'LongestTimeSpentLiving?': 'number | null',
  'MagicDamageDealt?': 'number | null',
  'MagicDamageDealtToChampions?': 'number | null',
  'MagicDamageTaken?': 'number | null',
  'MatchName?': 'string | null',
  'Matches?': 'number.integer',
  'Name?': 'string | null',
  'NeutralMinionsKIlled?': 'number | null',
  'NeutralMinionsKIlledTeamJungle?': 'number | null',
  'NeutralMinionsKilledEnemyJungle?': 'number | null',
  'ObjectivePlayerScore?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentId?': 'number.integer',
  'PentaKills?': 'number | null',
  'PhysicalDamageDealt?': 'number | null',
  'PhysicalDamageDealtToChampions?': 'number | null',
  'PhysicalDamageTaken?': 'number | null',
  'PlayerId?': 'number.integer',
  'Position?': 'string | null',
  'QuadraKills?': 'number | null',
  'SightWardsBoughtInGame?': 'number | null',
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'TenKillsOrAssists?': 'number | null',
  'TotalDamageDealt?': 'number | null',
  'TotalDamageDealtToChampions?': 'number | null',
  'TotalDamageTaken?': 'number | null',
  'TotalHeal?': 'number | null',
  'TotalMinionsKilled?': 'number | null',
  'TotalPlayerScore?': 'number | null',
  'TotalTimeCrowdControlDealt?': 'number | null',
  'TotalUnitsHealed?': 'number | null',
  'TripleKills?': 'number | null',
  'TrueDamageDealt?': 'number | null',
  'TrueDamageDealtToChampions?': 'number | null',
  'TrueDamageTaken?': 'number | null',
  'TurretKills?': 'number | null',
  'UnrealKills?': 'number | null',
  'Updated?': 'string | null',
  'VisionWardsBoughtInGame?': 'number | null',
  'WardsKilled?': 'number | null',
  'WardsPlaced?': 'number | null',
})

export type PlayerGame = typeof PlayerGameSchema.infer

export const TeamGameSchema = type({
  'Assists?': 'number | null',
  'CombatPlayerScore?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'Deaths?': 'number | null',
  'DoubleKills?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FirstBaron?': 'number | null',
  'FirstBlood?': 'number | null',
  'FirstDragon?': 'number | null',
  'FirstInhibitor?': 'number | null',
  'FirstRiftHerald?': 'number | null',
  'FirstTower?': 'number | null',
  'GameId?': 'number.integer',
  'Games?': 'number.integer',
  'GoldEarned?': 'number | null',
  'GoldSpent?': 'number | null',
  'InhibitorKills?': 'number | null',
  'IsClosed?': 'boolean',
  'KillingSpree?': 'number | null',
  'Kills?': 'number | null',
  'LargestCriticalStrike?': 'number | null',
  'LargestKillingSpree?': 'number | null',
  'LargestMultiKill?': 'number | null',
  'LongestTimeSpentLiving?': 'number | null',
  'MagicDamageDealt?': 'number | null',
  'MagicDamageDealtToChampions?': 'number | null',
  'MagicDamageTaken?': 'number | null',
  'MatchName?': 'string | null',
  'Matches?': 'number.integer',
  'Name?': 'string | null',
  'NeutralMinionsKIlled?': 'number | null',
  'NeutralMinionsKIlledTeamJungle?': 'number | null',
  'NeutralMinionsKilledEnemyJungle?': 'number | null',
  'ObjectivePlayerScore?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentId?': 'number.integer',
  'PentaKills?': 'number | null',
  'PhysicalDamageDealt?': 'number | null',
  'PhysicalDamageDealtToChampions?': 'number | null',
  'PhysicalDamageTaken?': 'number | null',
  'PlayerId?': 'number.integer',
  'Position?': 'string | null',
  'QuadraKills?': 'number | null',
  'SightWardsBoughtInGame?': 'number | null',
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'TenKillsOrAssists?': 'number | null',
  'TotalDamageDealt?': 'number | null',
  'TotalDamageDealtToChampions?': 'number | null',
  'TotalDamageTaken?': 'number | null',
  'TotalHeal?': 'number | null',
  'TotalMinionsKilled?': 'number | null',
  'TotalPlayerScore?': 'number | null',
  'TotalTimeCrowdControlDealt?': 'number | null',
  'TotalUnitsHealed?': 'number | null',
  'TripleKills?': 'number | null',
  'TrueDamageDealt?': 'number | null',
  'TrueDamageDealtToChampions?': 'number | null',
  'TrueDamageTaken?': 'number | null',
  'TurretKills?': 'number | null',
  'UnrealKills?': 'number | null',
  'Updated?': 'string | null',
  'VisionWardsBoughtInGame?': 'number | null',
  'WardsKilled?': 'number | null',
  'WardsPlaced?': 'number | null',
})

export type TeamGame = typeof TeamGameSchema.infer

export const BoxScoreSchema = type({
  'Game?': GameSchema,
  'Matches?': type(MatchSchema).array(),
  'PlayerGames?': type(PlayerGameSchema).array(),
  'TeamGames?': type(TeamGameSchema).array(),
})

export type BoxScore = typeof BoxScoreSchema.infer

export const ChampionSchema = type({
  'Armor?': 'number',
  'ArmorPerLevel?': 'number',
  'Attack?': 'number',
  'AttackDamage?': 'number',
  'AttackDamagePerLevel?': 'number',
  'AttackRange?': 'number',
  'AttackSpeedOffset?': 'number',
  'ChampionId?': 'number.integer',
  'Defense?': 'number',
  'Difficulty?': 'number',
  'Hp?': 'number',
  'HpRegen?': 'number',
  'HpRegenPerLevel?': 'number',
  'HpUpPerLevel?': 'number',
  'Magic?': 'number',
  'MoveSpeed?': 'number',
  'Mp?': 'number',
  'MpRegen?': 'number',
  'MpRegenPerLevel?': 'number',
  'MpUpPerLevel?': 'number',
  'Name?': 'string | null',
  'SpellBlock?': 'number',
  'SpellBlockPerLevel?': 'number',
  'Title?': 'string | null',
})

export type Champion = typeof ChampionSchema.infer

export const RoundSchema = type({
  'CurrentRound?': 'boolean',
  'CurrentWeek?': 'number.integer | null',
  'EndDate?': 'string | null',
  'Name?': 'string | null',
  'RoundId?': 'number.integer',
  'Season?': 'number.integer',
  'SeasonId?': 'number.integer',
  'SeasonType?': 'number.integer',
  'StartDate?': 'string | null',
  'Type?': 'string | null',
})

export type Round = typeof RoundSchema.infer

export const SeasonSchema = type({
  'CompetitionId?': 'number.integer',
  'CompetitionName?': 'string | null',
  'CurrentSeason?': 'boolean',
  'EndDate?': 'string | null',
  'Name?': 'string | null',
  'Rounds?': type(RoundSchema).array(),
  'Season?': 'number.integer',
  'SeasonId?': 'number.integer',
  'StartDate?': 'string | null',
})

export type Season = typeof SeasonSchema.infer

export const CompetitionSchema = type({
  'AreaId?': 'number.integer',
  'AreaName?': 'string | null',
  'CompetitionId?': 'number.integer',
  'Format?': 'string | null',
  'Gender?': 'string | null',
  'Name?': 'string | null',
  'PlayerStatsCoverage?': 'boolean | null',
  'Seasons?': type(SeasonSchema).array(),
  'Type?': 'string | null',
})

export type Competition = typeof CompetitionSchema.infer

export const PlayerSchema = type({
  'BirthCity?': 'string | null',
  'BirthCountry?': 'string | null',
  'BirthDate?': 'string | null',
  'CommonName?': 'string | null',
  'FirstName?': 'string | null',
  'Gender?': 'string | null',
  'LastName?': 'string | null',
  'MatchName?': 'string | null',
  'Nationality?': 'string | null',
  'PlayerId?': 'number.integer',
  'Position?': 'string | null',
  'Updated?': 'string | null',
})

export type Player = typeof PlayerSchema.infer

export const TeamDetailSchema = type({
  'Active?': 'boolean',
  'AreaId?': 'number.integer | null',
  'AreaName?': 'string | null',
  'Email?': 'string | null',
  'Facebook?': 'string | null',
  'Founded?': 'number.integer | null',
  'Gender?': 'string | null',
  'Instagram?': 'string | null',
  'Key?': 'string | null',
  'Name?': 'string | null',
  'Players?': type(PlayerSchema).array(),
  'PrimaryColor?': 'string | null',
  'QuaternaryColor?': 'string | null',
  'SecondaryColor?': 'string | null',
  'ShortName?': 'string | null',
  'TeamId?': 'number.integer',
  'TertiaryColor?': 'string | null',
  'Twitter?': 'string | null',
  'Type?': 'string | null',
  'Website?': 'string | null',
  'YouTube?': 'string | null',
})

export type TeamDetail = typeof TeamDetailSchema.infer

export const CompetitionDetailSchema = type({
  'AreaId?': 'number.integer',
  'AreaName?': 'string | null',
  'CompetitionId?': 'number.integer',
  'CurrentSeason?': SeasonSchema,
  'Format?': 'string | null',
  'Games?': type(GameSchema).array(),
  'Gender?': 'string | null',
  'Name?': 'string | null',
  'PlayerStatsCoverage?': 'boolean | null',
  'Seasons?': type(SeasonSchema).array(),
  'Teams?': type(TeamDetailSchema).array(),
  'Type?': 'string | null',
})

export type CompetitionDetail = typeof CompetitionDetailSchema.infer

export const MembershipSchema = type({
  'Active?': 'boolean',
  'EndDate?': 'string | null',
  'MembershipId?': 'number.integer',
  'PlayerId?': 'number.integer',
  'PlayerName?': 'string | null',
  'StartDate?': 'string | null',
  'TeamArea?': 'string | null',
  'TeamId?': 'number.integer',
  'TeamName?': 'string | null',
  'Updated?': 'string | null',
})

export type Membership = typeof MembershipSchema.infer

export const TeamSchema = type({
  'Active?': 'boolean',
  'AreaId?': 'number.integer | null',
  'AreaName?': 'string | null',
  'Email?': 'string | null',
  'Facebook?': 'string | null',
  'Founded?': 'number.integer | null',
  'Gender?': 'string | null',
  'Instagram?': 'string | null',
  'Key?': 'string | null',
  'Name?': 'string | null',
  'PrimaryColor?': 'string | null',
  'QuaternaryColor?': 'string | null',
  'SecondaryColor?': 'string | null',
  'ShortName?': 'string | null',
  'TeamId?': 'number.integer',
  'TertiaryColor?': 'string | null',
  'Twitter?': 'string | null',
  'Type?': 'string | null',
  'Website?': 'string | null',
  'YouTube?': 'string | null',
})

export type Team = typeof TeamSchema.infer

export const SeasonTeamSchema = type({
  'Active?': 'boolean',
  'Gender?': 'string | null',
  'SeasonId?': 'number.integer',
  'SeasonTeamId?': 'number.integer',
  'Team?': TeamSchema,
  'TeamId?': 'number.integer',
  'TeamName?': 'string | null',
  'Type?': 'string | null',
})

export type SeasonTeam = typeof SeasonTeamSchema.infer

export const StandingSchema = type({
  'Games?': 'number.integer',
  'Group?': 'string | null',
  'Losses?': 'number.integer',
  'Name?': 'string | null',
  'Order?': 'number.integer | null',
  'Points?': 'number.integer',
  'RoundId?': 'number.integer',
  'ScoreAgainst?': 'number.integer',
  'ScoreDifference?': 'number.integer',
  'ScoreFor?': 'number.integer',
  'StandingId?': 'number.integer',
  'TeamId?': 'number.integer',
  'Wins?': 'number.integer',
})

export type Standing = typeof StandingSchema.infer

export const VenueSchema = type({
  'Address?': 'string | null',
  'Capacity?': 'number.integer | null',
  'City?': 'string | null',
  'Country?': 'string | null',
  'GeoLat?': 'number | null',
  'GeoLong?': 'number | null',
  'Name?': 'string | null',
  'Nickname1?': 'string | null',
  'Nickname2?': 'string | null',
  'Open?': 'boolean',
  'Opened?': 'number.integer | null',
  'VenueId?': 'number.integer',
  'Zip?': 'string | null',
})

export type Venue = typeof VenueSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatActiveMembershipsHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(MembershipSchema).array()['~standard'] },
})

export const getFormatAreasHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(AreaSchema).array()['~standard'] },
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", gameid: 'string' })['~standard'] },
  response: { '~standard': type(BoxScoreSchema).array()['~standard'] },
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", date: 'string' })['~standard'] },
  response: { '~standard': type(BoxScoreSchema).array()['~standard'] },
})

export const getFormatChampionsHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(ChampionSchema).array()['~standard'] },
})

export const getFormatCompetitionDetailsCompetitionidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", competitionid: 'string' })['~standard'] },
  response: { '~standard': CompetitionDetailSchema['~standard'] },
})

export const getFormatCompetitionsHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(CompetitionSchema).array()['~standard'] },
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", date: 'string' })['~standard'] },
  response: { '~standard': type(GameSchema).array()['~standard'] },
})

export const getFormatHistoricalMembershipsHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(MembershipSchema).array()['~standard'] },
})

export const getFormatHistoricalMembershipsByTeamTeamidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", teamid: 'string' })['~standard'] },
  response: { '~standard': type(MembershipSchema).array()['~standard'] },
})

export const getFormatItemsHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(ItemSchema).array()['~standard'] },
})

export const getFormatMembershipsByTeamTeamidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", teamid: 'string' })['~standard'] },
  response: { '~standard': type(MembershipSchema).array()['~standard'] },
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", playerid: 'string' })['~standard'] },
  response: { '~standard': PlayerSchema['~standard'] },
})

export const getFormatPlayersHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
})

export const getFormatPlayersByTeamTeamidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", teamid: 'string' })['~standard'] },
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
})

export const getFormatScheduleRoundidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", roundid: 'string' })['~standard'] },
  response: { '~standard': type(GameSchema).array()['~standard'] },
})

export const getFormatSeasonTeamsSeasonidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", seasonid: 'string' })['~standard'] },
  response: { '~standard': type(SeasonTeamSchema).array()['~standard'] },
})

export const getFormatSpellsHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(SpellSchema).array()['~standard'] },
})

export const getFormatStandingsRoundidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", roundid: 'string' })['~standard'] },
  response: { '~standard': type(StandingSchema).array()['~standard'] },
})

export const getFormatTeamsHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})

export const getFormatVenuesHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(VenueSchema).array()['~standard'] },
})

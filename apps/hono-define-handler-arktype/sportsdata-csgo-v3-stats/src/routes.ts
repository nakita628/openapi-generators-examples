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

export const LeaderboardSchema = type({
  'Aces?': 'number | null',
  'Assists?': 'number | null',
  'AverageDamagePerRound?': 'number | null',
  'Clutch1v2s?': 'number | null',
  'Clutch1v3s?': 'number | null',
  'Clutch1v4s?': 'number | null',
  'Clutch1v5s?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'Deaths?': 'number | null',
  'EntryKills?': 'number | null',
  'FantasyPoints?': 'number | null',
  'GameId?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'Headshots?': 'number | null',
  'IsClosed?': 'boolean',
  'Kast?': 'number | null',
  'Kills?': 'number | null',
  'Maps?': 'number | null',
  'MatchName?': 'string | null',
  'Name?': 'string | null',
  'Opponent?': 'string | null',
  'OpponentId?': 'number.integer | null',
  'PlayerId?': 'number.integer | null',
  'QuadKills?': 'number | null',
  'Rating?': 'number | null',
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'Updated?': 'string | null',
  'UpdatedUtc?': 'string | null',
})

export type Leaderboard = typeof LeaderboardSchema.infer

export const MapSchema = type({
  'CurrentRound?': 'number.integer | null',
  'Leaderboards?': type(LeaderboardSchema).array(),
  'Name?': 'string | null',
  'Number?': 'number.integer | null',
  'Status?': 'string | null',
  'TeamAScore?': 'number.integer | null',
  'TeamBScore?': 'number.integer | null',
})

export type Map = typeof MapSchema.infer

export const BoxScoreSchema = type({ 'Game?': GameSchema, 'Maps?': type(MapSchema).array() })

export type BoxScore = typeof BoxScoreSchema.infer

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

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AreaSchema = z.object({
  AreaId: z.int().exactOptional(),
  CountryCode: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
})

export type Area = z.infer<typeof AreaSchema>

export const GameSchema = z.object({
  BestOf: z.string().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DrawMoneyLine: z.int().nullable().exactOptional(),
  GameId: z.int().exactOptional(),
  Group: z.string().nullable().exactOptional(),
  IsClosed: z.boolean().nullable().exactOptional(),
  PointSpread: z.number().nullable().exactOptional(),
  RoundId: z.int().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  Status: z.string().nullable().exactOptional(),
  TeamAId: z.int().nullable().exactOptional(),
  TeamAKey: z.string().nullable().exactOptional(),
  TeamAMoneyLine: z.int().nullable().exactOptional(),
  TeamAName: z.string().nullable().exactOptional(),
  TeamAPointSpreadPayout: z.int().nullable().exactOptional(),
  TeamAScore: z.int().nullable().exactOptional(),
  TeamBId: z.int().nullable().exactOptional(),
  TeamBKey: z.string().nullable().exactOptional(),
  TeamBMoneyLine: z.int().nullable().exactOptional(),
  TeamBName: z.string().nullable().exactOptional(),
  TeamBPointSpreadPayout: z.int().nullable().exactOptional(),
  TeamBScore: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UpdatedUtc: z.string().nullable().exactOptional(),
  VenueId: z.int().nullable().exactOptional(),
  VenueType: z.string().nullable().exactOptional(),
  Week: z.int().nullable().exactOptional(),
  Winner: z.string().nullable().exactOptional(),
})

export type Game = z.infer<typeof GameSchema>

export const LeaderboardSchema = z.object({
  Aces: z.number().nullable().exactOptional(),
  Assists: z.number().nullable().exactOptional(),
  AverageDamagePerRound: z.number().nullable().exactOptional(),
  Clutch1v2s: z.number().nullable().exactOptional(),
  Clutch1v3s: z.number().nullable().exactOptional(),
  Clutch1v4s: z.number().nullable().exactOptional(),
  Clutch1v5s: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  Deaths: z.number().nullable().exactOptional(),
  EntryKills: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  GameId: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  Headshots: z.number().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  Kast: z.number().nullable().exactOptional(),
  Kills: z.number().nullable().exactOptional(),
  Maps: z.number().nullable().exactOptional(),
  MatchName: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentId: z.int().nullable().exactOptional(),
  PlayerId: z.int().nullable().exactOptional(),
  QuadKills: z.number().nullable().exactOptional(),
  Rating: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamId: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UpdatedUtc: z.string().nullable().exactOptional(),
})

export type Leaderboard = z.infer<typeof LeaderboardSchema>

export const MapSchema = z.object({
  CurrentRound: z.int().nullable().exactOptional(),
  Leaderboards: z.array(LeaderboardSchema).exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Number: z.int().nullable().exactOptional(),
  Status: z.string().nullable().exactOptional(),
  TeamAScore: z.int().nullable().exactOptional(),
  TeamBScore: z.int().nullable().exactOptional(),
})

export type Map = z.infer<typeof MapSchema>

export const BoxScoreSchema = z.object({
  Game: GameSchema.exactOptional(),
  Maps: z.array(MapSchema).exactOptional(),
})

export type BoxScore = z.infer<typeof BoxScoreSchema>

export const RoundSchema = z.object({
  CurrentRound: z.boolean().exactOptional(),
  CurrentWeek: z.int().nullable().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  RoundId: z.int().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonId: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type Round = z.infer<typeof RoundSchema>

export const SeasonSchema = z.object({
  CompetitionId: z.int().exactOptional(),
  CompetitionName: z.string().nullable().exactOptional(),
  CurrentSeason: z.boolean().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Rounds: z.array(RoundSchema).exactOptional(),
  Season: z.int().exactOptional(),
  SeasonId: z.int().exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
})

export type Season = z.infer<typeof SeasonSchema>

export const CompetitionSchema = z.object({
  AreaId: z.int().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  CompetitionId: z.int().exactOptional(),
  Format: z.string().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PlayerStatsCoverage: z.boolean().nullable().exactOptional(),
  Seasons: z.array(SeasonSchema).exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type Competition = z.infer<typeof CompetitionSchema>

export const PlayerSchema = z.object({
  BirthCity: z.string().nullable().exactOptional(),
  BirthCountry: z.string().nullable().exactOptional(),
  BirthDate: z.string().nullable().exactOptional(),
  CommonName: z.string().nullable().exactOptional(),
  FirstName: z.string().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  MatchName: z.string().nullable().exactOptional(),
  Nationality: z.string().nullable().exactOptional(),
  PlayerId: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
})

export type Player = z.infer<typeof PlayerSchema>

export const TeamDetailSchema = z.object({
  Active: z.boolean().exactOptional(),
  AreaId: z.int().nullable().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  Email: z.string().nullable().exactOptional(),
  Facebook: z.string().nullable().exactOptional(),
  Founded: z.int().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Instagram: z.string().nullable().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Players: z.array(PlayerSchema).exactOptional(),
  PrimaryColor: z.string().nullable().exactOptional(),
  QuaternaryColor: z.string().nullable().exactOptional(),
  SecondaryColor: z.string().nullable().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  TertiaryColor: z.string().nullable().exactOptional(),
  Twitter: z.string().nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
  Website: z.string().nullable().exactOptional(),
  YouTube: z.string().nullable().exactOptional(),
})

export type TeamDetail = z.infer<typeof TeamDetailSchema>

export const CompetitionDetailSchema = z.object({
  AreaId: z.int().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  CompetitionId: z.int().exactOptional(),
  CurrentSeason: SeasonSchema.exactOptional(),
  Format: z.string().nullable().exactOptional(),
  Games: z.array(GameSchema).exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PlayerStatsCoverage: z.boolean().nullable().exactOptional(),
  Seasons: z.array(SeasonSchema).exactOptional(),
  Teams: z.array(TeamDetailSchema).exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type CompetitionDetail = z.infer<typeof CompetitionDetailSchema>

export const MembershipSchema = z.object({
  Active: z.boolean().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
  MembershipId: z.int().exactOptional(),
  PlayerId: z.int().exactOptional(),
  PlayerName: z.string().nullable().exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
  TeamArea: z.string().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  TeamName: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
})

export type Membership = z.infer<typeof MembershipSchema>

export const TeamSchema = z.object({
  Active: z.boolean().exactOptional(),
  AreaId: z.int().nullable().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  Email: z.string().nullable().exactOptional(),
  Facebook: z.string().nullable().exactOptional(),
  Founded: z.int().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Instagram: z.string().nullable().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PrimaryColor: z.string().nullable().exactOptional(),
  QuaternaryColor: z.string().nullable().exactOptional(),
  SecondaryColor: z.string().nullable().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  TertiaryColor: z.string().nullable().exactOptional(),
  Twitter: z.string().nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
  Website: z.string().nullable().exactOptional(),
  YouTube: z.string().nullable().exactOptional(),
})

export type Team = z.infer<typeof TeamSchema>

export const SeasonTeamSchema = z.object({
  Active: z.boolean().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  SeasonId: z.int().exactOptional(),
  SeasonTeamId: z.int().exactOptional(),
  Team: TeamSchema.exactOptional(),
  TeamId: z.int().exactOptional(),
  TeamName: z.string().nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type SeasonTeam = z.infer<typeof SeasonTeamSchema>

export const StandingSchema = z.object({
  Games: z.int().exactOptional(),
  Group: z.string().nullable().exactOptional(),
  Losses: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Order: z.int().nullable().exactOptional(),
  Points: z.int().exactOptional(),
  RoundId: z.int().exactOptional(),
  ScoreAgainst: z.int().exactOptional(),
  ScoreDifference: z.int().exactOptional(),
  ScoreFor: z.int().exactOptional(),
  StandingId: z.int().exactOptional(),
  TeamId: z.int().exactOptional(),
  Wins: z.int().exactOptional(),
})

export type Standing = z.infer<typeof StandingSchema>

export const VenueSchema = z.object({
  Address: z.string().nullable().exactOptional(),
  Capacity: z.int().nullable().exactOptional(),
  City: z.string().nullable().exactOptional(),
  Country: z.string().nullable().exactOptional(),
  GeoLat: z.number().nullable().exactOptional(),
  GeoLong: z.number().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Nickname1: z.string().nullable().exactOptional(),
  Nickname2: z.string().nullable().exactOptional(),
  Open: z.boolean().exactOptional(),
  Opened: z.int().nullable().exactOptional(),
  VenueId: z.int().exactOptional(),
  Zip: z.string().nullable().exactOptional(),
})

export type Venue = z.infer<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatActiveMembershipsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(MembershipSchema),
})

export const getFormatAreasHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(AreaSchema),
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), gameid: z.string() }),
  response: z.array(BoxScoreSchema),
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(BoxScoreSchema),
})

export const getFormatCompetitionDetailsCompetitionidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), competitionid: z.string() }),
  response: CompetitionDetailSchema,
})

export const getFormatCompetitionsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(CompetitionSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatHistoricalMembershipsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(MembershipSchema),
})

export const getFormatHistoricalMembershipsByTeamTeamidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
  response: z.array(MembershipSchema),
})

export const getFormatMembershipsByTeamTeamidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
  response: z.array(MembershipSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
  response: PlayerSchema,
})

export const getFormatPlayersHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(PlayerSchema),
})

export const getFormatPlayersByTeamTeamidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
  response: z.array(PlayerSchema),
})

export const getFormatScheduleRoundidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatSeasonTeamsSeasonidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }),
  response: z.array(SeasonTeamSchema),
})

export const getFormatStandingsRoundidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
  response: z.array(StandingSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(TeamSchema),
})

export const getFormatVenuesHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(VenueSchema),
})

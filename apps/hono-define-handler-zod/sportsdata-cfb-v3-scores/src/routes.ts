import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TeamSchema = z.object({
  Active: z.boolean().exactOptional(),
  ApRank: z.int().nullable().exactOptional(),
  CoachesRank: z.int().nullable().exactOptional(),
  Conference: z.string().nullable().exactOptional(),
  ConferenceID: z.int().nullable().exactOptional(),
  ConferenceLosses: z.int().nullable().exactOptional(),
  ConferenceWins: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PlayoffRank: z.int().nullable().exactOptional(),
  RankSeason: z.int().nullable().exactOptional(),
  RankSeasonType: z.int().nullable().exactOptional(),
  RankWeek: z.int().nullable().exactOptional(),
  School: z.string().nullable().exactOptional(),
  ShortDisplayName: z.string().nullable().exactOptional(),
  StadiumID: z.int().exactOptional(),
  TeamID: z.int().exactOptional(),
  TeamLogoUrl: z.string().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type Team = z.infer<typeof TeamSchema>

export const ConferenceSchema = z.object({
  ConferenceID: z.int().exactOptional(),
  ConferenceName: z.string().nullable().exactOptional(),
  DivisionName: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Teams: z.array(TeamSchema).exactOptional(),
})

export type Conference = z.infer<typeof ConferenceSchema>

export const PeriodSchema = z.object({
  AwayScore: z.int().nullable().exactOptional(),
  GameID: z.int().exactOptional(),
  HomeScore: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Number: z.int().exactOptional(),
  PeriodID: z.int().exactOptional(),
})

export type Period = z.infer<typeof PeriodSchema>

export const StadiumSchema = z.object({
  Active: z.boolean().exactOptional(),
  City: z.string().nullable().exactOptional(),
  Dome: z.boolean().exactOptional(),
  GeoLat: z.number().nullable().exactOptional(),
  GeoLong: z.number().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  StadiumID: z.int().exactOptional(),
  State: z.string().nullable().exactOptional(),
})

export type Stadium = z.infer<typeof StadiumSchema>

export const GameSchema = z.object({
  Attendance: z.int().nullable().exactOptional(),
  AwayPointSpreadPayout: z.int().nullable().exactOptional(),
  AwayRotationNumber: z.int().nullable().exactOptional(),
  AwayTeam: z.string().nullable().exactOptional(),
  AwayTeamID: z.int().exactOptional(),
  AwayTeamMoneyLine: z.int().nullable().exactOptional(),
  AwayTeamName: z.string().nullable().exactOptional(),
  AwayTeamScore: z.int().nullable().exactOptional(),
  Channel: z.string().nullable().exactOptional(),
  Created: z.string().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  DateTimeUTC: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  Distance: z.int().nullable().exactOptional(),
  Down: z.int().nullable().exactOptional(),
  GameEndDateTime: z.string().nullable().exactOptional(),
  GameID: z.int().exactOptional(),
  GlobalAwayTeamID: z.int().exactOptional(),
  GlobalGameID: z.int().exactOptional(),
  GlobalHomeTeamID: z.int().exactOptional(),
  HomePointSpreadPayout: z.int().nullable().exactOptional(),
  HomeRotationNumber: z.int().nullable().exactOptional(),
  HomeTeam: z.string().nullable().exactOptional(),
  HomeTeamID: z.int().exactOptional(),
  HomeTeamMoneyLine: z.int().nullable().exactOptional(),
  HomeTeamName: z.string().nullable().exactOptional(),
  HomeTeamScore: z.int().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  NeutralVenue: z.boolean().nullable().exactOptional(),
  OverPayout: z.int().nullable().exactOptional(),
  OverUnder: z.number().nullable().exactOptional(),
  Period: z.string().nullable().exactOptional(),
  Periods: z.array(PeriodSchema).exactOptional(),
  PointSpread: z.number().nullable().exactOptional(),
  Possession: z.string().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  Stadium: StadiumSchema.exactOptional(),
  StadiumID: z.int().nullable().exactOptional(),
  Status: z.string().nullable().exactOptional(),
  TimeRemainingMinutes: z.int().nullable().exactOptional(),
  TimeRemainingSeconds: z.int().nullable().exactOptional(),
  Title: z.string().nullable().exactOptional(),
  UnderPayout: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Week: z.int().nullable().exactOptional(),
  YardLine: z.int().nullable().exactOptional(),
  YardLineTerritory: z.string().nullable().exactOptional(),
})

export type Game = z.infer<typeof GameSchema>

export const PlayerSchema = z.object({
  BirthCity: z.string().nullable().exactOptional(),
  BirthState: z.string().nullable().exactOptional(),
  Class: z.string().nullable().exactOptional(),
  Created: z.string().nullable().exactOptional(),
  FirstName: z.string().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  Height: z.int().nullable().exactOptional(),
  InjuryBodyPart: z.string().nullable().exactOptional(),
  InjuryNotes: z.string().nullable().exactOptional(),
  InjuryStartDate: z.string().nullable().exactOptional(),
  InjuryStatus: z.string().nullable().exactOptional(),
  Jersey: z.int().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  PositionCategory: z.string().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Weight: z.int().nullable().exactOptional(),
})

export type Player = z.infer<typeof PlayerSchema>

export const SeasonSchema = z.object({
  ApiSeason: z.string().nullable().exactOptional(),
  ApiWeek: z.int().nullable().exactOptional(),
  Description: z.string().nullable().exactOptional(),
  EndYear: z.int().exactOptional(),
  Season: z.int().exactOptional(),
  StartYear: z.int().exactOptional(),
})

export type Season = z.infer<typeof SeasonSchema>

export const TeamGameSchema = z.object({
  AssistedTackles: z.number().nullable().exactOptional(),
  Created: z.string().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  ExtraPointsAttempted: z.number().nullable().exactOptional(),
  ExtraPointsMade: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FieldGoalPercentage: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.number().nullable().exactOptional(),
  FieldGoalsLongestMade: z.number().nullable().exactOptional(),
  FieldGoalsMade: z.number().nullable().exactOptional(),
  FirstDowns: z.int().nullable().exactOptional(),
  FourthDownAttempts: z.int().nullable().exactOptional(),
  FourthDownConversions: z.int().nullable().exactOptional(),
  FumbleReturnTouchdowns: z.number().nullable().exactOptional(),
  Fumbles: z.number().nullable().exactOptional(),
  FumblesLost: z.number().nullable().exactOptional(),
  FumblesRecovered: z.number().nullable().exactOptional(),
  GameID: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalGameID: z.int().nullable().exactOptional(),
  GlobalOpponentID: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  HomeOrAway: z.string().nullable().exactOptional(),
  InterceptionReturnTouchdowns: z.number().nullable().exactOptional(),
  InterceptionReturnYards: z.number().nullable().exactOptional(),
  Interceptions: z.number().nullable().exactOptional(),
  IsGameOver: z.boolean().exactOptional(),
  KickReturnLong: z.number().nullable().exactOptional(),
  KickReturnTouchdowns: z.number().nullable().exactOptional(),
  KickReturnYards: z.number().nullable().exactOptional(),
  KickReturnYardsPerAttempt: z.number().nullable().exactOptional(),
  KickReturns: z.number().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentID: z.int().nullable().exactOptional(),
  OpponentScore: z.int().nullable().exactOptional(),
  PassesDefended: z.number().nullable().exactOptional(),
  PassingAttempts: z.number().nullable().exactOptional(),
  PassingCompletionPercentage: z.number().nullable().exactOptional(),
  PassingCompletions: z.number().nullable().exactOptional(),
  PassingInterceptions: z.number().nullable().exactOptional(),
  PassingRating: z.number().nullable().exactOptional(),
  PassingTouchdowns: z.number().nullable().exactOptional(),
  PassingYards: z.number().nullable().exactOptional(),
  PassingYardsPerAttempt: z.number().nullable().exactOptional(),
  PassingYardsPerCompletion: z.number().nullable().exactOptional(),
  Penalties: z.int().nullable().exactOptional(),
  PenaltyYards: z.int().nullable().exactOptional(),
  PuntAverage: z.number().nullable().exactOptional(),
  PuntLong: z.number().nullable().exactOptional(),
  PuntReturnLong: z.number().nullable().exactOptional(),
  PuntReturnTouchdowns: z.number().nullable().exactOptional(),
  PuntReturnYards: z.number().nullable().exactOptional(),
  PuntReturnYardsPerAttempt: z.number().nullable().exactOptional(),
  PuntReturns: z.number().nullable().exactOptional(),
  PuntYards: z.number().nullable().exactOptional(),
  Punts: z.number().nullable().exactOptional(),
  QuarterbackHurries: z.number().nullable().exactOptional(),
  ReceivingLong: z.number().nullable().exactOptional(),
  ReceivingTouchdowns: z.number().nullable().exactOptional(),
  ReceivingYards: z.number().nullable().exactOptional(),
  ReceivingYardsPerReception: z.number().nullable().exactOptional(),
  Receptions: z.number().nullable().exactOptional(),
  RushingAttempts: z.number().nullable().exactOptional(),
  RushingLong: z.number().nullable().exactOptional(),
  RushingTouchdowns: z.number().nullable().exactOptional(),
  RushingYards: z.number().nullable().exactOptional(),
  RushingYardsPerAttempt: z.number().nullable().exactOptional(),
  Sacks: z.number().nullable().exactOptional(),
  Score: z.int().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  SoloTackles: z.number().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  TacklesForLoss: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThirdDownAttempts: z.int().nullable().exactOptional(),
  ThirdDownConversions: z.int().nullable().exactOptional(),
  TimeOfPossessionMinutes: z.int().nullable().exactOptional(),
  TimeOfPossessionSeconds: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Week: z.int().nullable().exactOptional(),
})

export type TeamGame = z.infer<typeof TeamGameSchema>

export const TeamSeasonSchema = z.object({
  AssistedTackles: z.number().nullable().exactOptional(),
  ConferenceLosses: z.int().nullable().exactOptional(),
  ConferencePointsAgainst: z.int().nullable().exactOptional(),
  ConferencePointsFor: z.int().nullable().exactOptional(),
  ConferenceRank: z.int().nullable().exactOptional(),
  ConferenceWins: z.int().nullable().exactOptional(),
  Created: z.string().nullable().exactOptional(),
  DivisionRank: z.int().nullable().exactOptional(),
  ExtraPointsAttempted: z.number().nullable().exactOptional(),
  ExtraPointsMade: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FieldGoalPercentage: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.number().nullable().exactOptional(),
  FieldGoalsLongestMade: z.number().nullable().exactOptional(),
  FieldGoalsMade: z.number().nullable().exactOptional(),
  FirstDowns: z.int().nullable().exactOptional(),
  FourthDownAttempts: z.int().nullable().exactOptional(),
  FourthDownConversions: z.int().nullable().exactOptional(),
  FumbleReturnTouchdowns: z.number().nullable().exactOptional(),
  Fumbles: z.number().nullable().exactOptional(),
  FumblesLost: z.number().nullable().exactOptional(),
  FumblesRecovered: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  HomeLosses: z.int().nullable().exactOptional(),
  HomeWins: z.int().nullable().exactOptional(),
  InterceptionReturnTouchdowns: z.number().nullable().exactOptional(),
  InterceptionReturnYards: z.number().nullable().exactOptional(),
  Interceptions: z.number().nullable().exactOptional(),
  KickReturnLong: z.number().nullable().exactOptional(),
  KickReturnTouchdowns: z.number().nullable().exactOptional(),
  KickReturnYards: z.number().nullable().exactOptional(),
  KickReturnYardsPerAttempt: z.number().nullable().exactOptional(),
  KickReturns: z.number().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OpponentScore: z.int().nullable().exactOptional(),
  PassesDefended: z.number().nullable().exactOptional(),
  PassingAttempts: z.number().nullable().exactOptional(),
  PassingCompletionPercentage: z.number().nullable().exactOptional(),
  PassingCompletions: z.number().nullable().exactOptional(),
  PassingInterceptions: z.number().nullable().exactOptional(),
  PassingRating: z.number().nullable().exactOptional(),
  PassingTouchdowns: z.number().nullable().exactOptional(),
  PassingYards: z.number().nullable().exactOptional(),
  PassingYardsPerAttempt: z.number().nullable().exactOptional(),
  PassingYardsPerCompletion: z.number().nullable().exactOptional(),
  Penalties: z.int().nullable().exactOptional(),
  PenaltyYards: z.int().nullable().exactOptional(),
  PointsAgainst: z.int().nullable().exactOptional(),
  PointsFor: z.int().nullable().exactOptional(),
  PuntAverage: z.number().nullable().exactOptional(),
  PuntLong: z.number().nullable().exactOptional(),
  PuntReturnLong: z.number().nullable().exactOptional(),
  PuntReturnTouchdowns: z.number().nullable().exactOptional(),
  PuntReturnYards: z.number().nullable().exactOptional(),
  PuntReturnYardsPerAttempt: z.number().nullable().exactOptional(),
  PuntReturns: z.number().nullable().exactOptional(),
  PuntYards: z.number().nullable().exactOptional(),
  Punts: z.number().nullable().exactOptional(),
  QuarterbackHurries: z.number().nullable().exactOptional(),
  ReceivingLong: z.number().nullable().exactOptional(),
  ReceivingTouchdowns: z.number().nullable().exactOptional(),
  ReceivingYards: z.number().nullable().exactOptional(),
  ReceivingYardsPerReception: z.number().nullable().exactOptional(),
  Receptions: z.number().nullable().exactOptional(),
  RoadLosses: z.int().nullable().exactOptional(),
  RoadWins: z.int().nullable().exactOptional(),
  RushingAttempts: z.number().nullable().exactOptional(),
  RushingLong: z.number().nullable().exactOptional(),
  RushingTouchdowns: z.number().nullable().exactOptional(),
  RushingYards: z.number().nullable().exactOptional(),
  RushingYardsPerAttempt: z.number().nullable().exactOptional(),
  Sacks: z.number().nullable().exactOptional(),
  Score: z.int().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  SoloTackles: z.number().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Streak: z.int().nullable().exactOptional(),
  TacklesForLoss: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThirdDownAttempts: z.int().nullable().exactOptional(),
  ThirdDownConversions: z.int().nullable().exactOptional(),
  TimeOfPossessionMinutes: z.int().nullable().exactOptional(),
  TimeOfPossessionSeconds: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type TeamSeason = z.infer<typeof TeamSeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAreAnyGamesInProgressHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.boolean(),
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.int(),
})

export const getFormatCurrentSeasonDetailsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: SeasonSchema,
})

export const getFormatCurrentSeasonTypeHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.string().nullable(),
})

export const getFormatCurrentWeekHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.int().nullable(),
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatGamesByWeekSeasonWeekHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    season: z.string(),
    week: z.string(),
  }),
  response: z.array(GameSchema),
})

export const getFormatInjuredPlayersHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(PlayerSchema),
})

export const getFormatLeagueHierarchyHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(ConferenceSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']), playerid: z.string() }),
  response: z.array(PlayerSchema),
})

export const getFormatPlayersHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']) }),
  response: z.array(PlayerSchema),
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']), team: z.string() }),
  response: z.array(PlayerSchema),
})

export const getFormatStadiumsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(StadiumSchema),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    season: z.string(),
    teamid: z.string(),
    numberofgames: z.string(),
  }),
  response: z.array(TeamGameSchema),
})

export const getFormatTeamGameStatsByWeekSeasonWeekHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    season: z.string(),
    week: z.string(),
  }),
  response: z.array(TeamGameSchema),
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(TeamSeasonSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(TeamSchema),
})

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PenaltySchema = z.object({
  BenchPenaltyServedByPlayerID: z.int().nullable().exactOptional(),
  Description: z.string().nullable().exactOptional(),
  DrawnByPlayerID: z.int().nullable().exactOptional(),
  DrawnByTeamID: z.int().nullable().exactOptional(),
  IsBenchPenalty: z.boolean().nullable().exactOptional(),
  PenalizedPlayerID: z.int().nullable().exactOptional(),
  PenalizedTeamID: z.int().nullable().exactOptional(),
  PenaltyID: z.int().exactOptional(),
  PenaltyMinutes: z.int().nullable().exactOptional(),
  PeriodID: z.int().exactOptional(),
  Sequence: z.int().nullable().exactOptional(),
  TimeRemainingMinutes: z.int().nullable().exactOptional(),
  TimeRemainingSeconds: z.int().nullable().exactOptional(),
})

export type Penalty = z.infer<typeof PenaltySchema>

export const ScoringPlaySchema = z.object({
  AllowedByTeamID: z.int().nullable().exactOptional(),
  AssistedByPlayerID1: z.int().nullable().exactOptional(),
  AssistedByPlayerID2: z.int().nullable().exactOptional(),
  AwayTeamScore: z.int().nullable().exactOptional(),
  EmptyNet: z.boolean().nullable().exactOptional(),
  HomeTeamScore: z.int().nullable().exactOptional(),
  PeriodID: z.int().exactOptional(),
  PowerPlay: z.boolean().nullable().exactOptional(),
  ScoredByPlayerID: z.int().nullable().exactOptional(),
  ScoredByTeamID: z.int().nullable().exactOptional(),
  ScoringPlayID: z.int().exactOptional(),
  Sequence: z.int().nullable().exactOptional(),
  ShortHanded: z.boolean().nullable().exactOptional(),
  TimeRemainingMinutes: z.int().nullable().exactOptional(),
  TimeRemainingSeconds: z.int().nullable().exactOptional(),
})

export type ScoringPlay = z.infer<typeof ScoringPlaySchema>

export const PeriodSchema = z.object({
  AwayScore: z.int().nullable().exactOptional(),
  GameID: z.int().exactOptional(),
  HomeScore: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Penalties: z.array(PenaltySchema).exactOptional(),
  PeriodID: z.int().exactOptional(),
  ScoringPlays: z.array(ScoringPlaySchema).exactOptional(),
})

export type Period = z.infer<typeof PeriodSchema>

export const SeriesSchema = z.object({
  AwayTeamWins: z.int().exactOptional(),
  GameNumber: z.int().exactOptional(),
  HomeTeamWins: z.int().exactOptional(),
  MaxLength: z.int().exactOptional(),
})

export type Series = z.infer<typeof SeriesSchema>

export const GameSchema = z.object({
  Attendance: z.int().nullable().exactOptional(),
  AwayRotationNumber: z.int().nullable().exactOptional(),
  AwayTeam: z.string().nullable().exactOptional(),
  AwayTeamID: z.int().exactOptional(),
  AwayTeamMoneyLine: z.int().nullable().exactOptional(),
  AwayTeamScore: z.int().nullable().exactOptional(),
  Channel: z.string().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  DateTimeUTC: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  GameEndDateTime: z.string().nullable().exactOptional(),
  GameID: z.int().exactOptional(),
  GlobalAwayTeamID: z.int().exactOptional(),
  GlobalGameID: z.int().exactOptional(),
  GlobalHomeTeamID: z.int().exactOptional(),
  HomeRotationNumber: z.int().nullable().exactOptional(),
  HomeTeam: z.string().nullable().exactOptional(),
  HomeTeamID: z.int().exactOptional(),
  HomeTeamMoneyLine: z.int().nullable().exactOptional(),
  HomeTeamScore: z.int().nullable().exactOptional(),
  IsClosed: z.boolean().nullable().exactOptional(),
  LastPlay: z.string().nullable().exactOptional(),
  NeutralVenue: z.boolean().nullable().exactOptional(),
  OverPayout: z.int().nullable().exactOptional(),
  OverUnder: z.number().nullable().exactOptional(),
  Period: z.string().nullable().exactOptional(),
  Periods: z.array(PeriodSchema).exactOptional(),
  PointSpread: z.number().nullable().exactOptional(),
  PointSpreadAwayTeamMoneyLine: z.int().nullable().exactOptional(),
  PointSpreadHomeTeamMoneyLine: z.int().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  SeriesInfo: SeriesSchema.exactOptional(),
  StadiumID: z.int().nullable().exactOptional(),
  Status: z.string().nullable().exactOptional(),
  TimeRemainingMinutes: z.int().nullable().exactOptional(),
  TimeRemainingSeconds: z.int().nullable().exactOptional(),
  UnderPayout: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
})

export type Game = z.infer<typeof GameSchema>

export const NewsSchema = z.object({
  Content: z.string().nullable().exactOptional(),
  NewsID: z.int().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  Source: z.string().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  TermsOfUse: z.string().nullable().exactOptional(),
  Title: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Url: z.string().nullable().exactOptional(),
})

export type News = z.infer<typeof NewsSchema>

export const OpponentSeasonSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  BenchPenaltyMinutes: z.number().nullable().exactOptional(),
  Blocks: z.number().nullable().exactOptional(),
  EmptyNetGoals: z.number().nullable().exactOptional(),
  FaceoffsLost: z.number().nullable().exactOptional(),
  FaceoffsWon: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  Giveaways: z.number().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  Goals: z.number().nullable().exactOptional(),
  GoaltendingGoalsAgainst: z.number().nullable().exactOptional(),
  GoaltendingLosses: z.number().nullable().exactOptional(),
  GoaltendingMinutes: z.int().nullable().exactOptional(),
  GoaltendingOvertimeLosses: z.number().nullable().exactOptional(),
  GoaltendingSaves: z.number().nullable().exactOptional(),
  GoaltendingSeconds: z.int().nullable().exactOptional(),
  GoaltendingShotsAgainst: z.number().nullable().exactOptional(),
  GoaltendingShutouts: z.number().nullable().exactOptional(),
  GoaltendingWins: z.number().nullable().exactOptional(),
  HatTricks: z.number().nullable().exactOptional(),
  Hits: z.number().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OpponentPosition: z.string().nullable().exactOptional(),
  OvertimeLosses: z.int().nullable().exactOptional(),
  PenaltyMinutes: z.number().nullable().exactOptional(),
  PlusMinus: z.number().nullable().exactOptional(),
  PowerPlayAssists: z.number().nullable().exactOptional(),
  PowerPlayGoals: z.number().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  Seconds: z.int().nullable().exactOptional(),
  Shifts: z.number().nullable().exactOptional(),
  ShootoutGoals: z.number().nullable().exactOptional(),
  ShortHandedAssists: z.number().nullable().exactOptional(),
  ShortHandedGoals: z.number().nullable().exactOptional(),
  ShotsOnGoal: z.number().nullable().exactOptional(),
  Started: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Takeaways: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type OpponentSeason = z.infer<typeof OpponentSeasonSchema>

export const PlayerSchema = z.object({
  BirthCity: z.string().nullable().exactOptional(),
  BirthDate: z.string().nullable().exactOptional(),
  BirthState: z.string().nullable().exactOptional(),
  Catches: z.string().nullable().exactOptional(),
  DepthChartOrder: z.int().nullable().exactOptional(),
  DepthChartPosition: z.string().nullable().exactOptional(),
  DraftKingsName: z.string().nullable().exactOptional(),
  DraftKingsPlayerID: z.int().nullable().exactOptional(),
  FanDuelName: z.string().nullable().exactOptional(),
  FanDuelPlayerID: z.int().nullable().exactOptional(),
  FantasyAlarmPlayerID: z.int().nullable().exactOptional(),
  FantasyDraftName: z.string().nullable().exactOptional(),
  FantasyDraftPlayerID: z.int().nullable().exactOptional(),
  FirstName: z.string().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  Height: z.int().nullable().exactOptional(),
  InjuryBodyPart: z.string().nullable().exactOptional(),
  InjuryNotes: z.string().nullable().exactOptional(),
  InjuryStartDate: z.string().nullable().exactOptional(),
  InjuryStatus: z.string().nullable().exactOptional(),
  Jersey: z.int().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  PhotoUrl: z.string().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  RotoWirePlayerID: z.int().nullable().exactOptional(),
  RotoworldPlayerID: z.int().nullable().exactOptional(),
  Shoots: z.string().nullable().exactOptional(),
  SportRadarPlayerID: z.string().nullable().exactOptional(),
  SportsDirectPlayerID: z.int().nullable().exactOptional(),
  StatsPlayerID: z.int().nullable().exactOptional(),
  Status: z.string().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  UsaTodayHeadshotNoBackgroundUpdated: z.string().nullable().exactOptional(),
  UsaTodayHeadshotNoBackgroundUrl: z.string().nullable().exactOptional(),
  UsaTodayHeadshotUpdated: z.string().nullable().exactOptional(),
  UsaTodayHeadshotUrl: z.string().nullable().exactOptional(),
  UsaTodayPlayerID: z.int().nullable().exactOptional(),
  Weight: z.int().nullable().exactOptional(),
  XmlTeamPlayerID: z.int().nullable().exactOptional(),
  YahooName: z.string().nullable().exactOptional(),
  YahooPlayerID: z.int().nullable().exactOptional(),
})

export type Player = z.infer<typeof PlayerSchema>

export const SeasonSchema = z.object({
  ApiSeason: z.string().nullable().exactOptional(),
  Description: z.string().nullable().exactOptional(),
  EndYear: z.int().exactOptional(),
  PostSeasonStartDate: z.string().nullable().exactOptional(),
  RegularSeasonStartDate: z.string().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.string().nullable().exactOptional(),
  StartYear: z.int().exactOptional(),
})

export type Season = z.infer<typeof SeasonSchema>

export const StadiumSchema = z.object({
  Active: z.boolean().exactOptional(),
  Address: z.string().nullable().exactOptional(),
  Capacity: z.int().nullable().exactOptional(),
  City: z.string().nullable().exactOptional(),
  Country: z.string().nullable().exactOptional(),
  GeoLat: z.number().nullable().exactOptional(),
  GeoLong: z.number().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  StadiumID: z.int().exactOptional(),
  State: z.string().nullable().exactOptional(),
  Zip: z.string().nullable().exactOptional(),
})

export type Stadium = z.infer<typeof StadiumSchema>

export const StandingSchema = z.object({
  City: z.string().nullable().exactOptional(),
  Conference: z.string().nullable().exactOptional(),
  ConferenceLosses: z.int().nullable().exactOptional(),
  ConferenceRank: z.int().nullable().exactOptional(),
  ConferenceWins: z.int().nullable().exactOptional(),
  Division: z.string().nullable().exactOptional(),
  DivisionLosses: z.int().nullable().exactOptional(),
  DivisionRank: z.int().nullable().exactOptional(),
  DivisionWins: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OvertimeLosses: z.int().nullable().exactOptional(),
  Percentage: z.number().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  ShutoutWins: z.int().nullable().exactOptional(),
  TeamID: z.int().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type Standing = z.infer<typeof StandingSchema>

export const TeamSchema = z.object({
  Active: z.boolean().exactOptional(),
  City: z.string().nullable().exactOptional(),
  Conference: z.string().nullable().exactOptional(),
  Division: z.string().nullable().exactOptional(),
  GlobalTeamID: z.int().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PrimaryColor: z.string().nullable().exactOptional(),
  QuaternaryColor: z.string().nullable().exactOptional(),
  SecondaryColor: z.string().nullable().exactOptional(),
  StadiumID: z.int().nullable().exactOptional(),
  TeamID: z.int().exactOptional(),
  TertiaryColor: z.string().nullable().exactOptional(),
  WikipediaLogoUrl: z.string().nullable().exactOptional(),
  WikipediaWordMarkUrl: z.string().nullable().exactOptional(),
})

export type Team = z.infer<typeof TeamSchema>

export const TeamGameSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  BenchPenaltyMinutes: z.number().nullable().exactOptional(),
  Blocks: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  EmptyNetGoals: z.number().nullable().exactOptional(),
  FaceoffsLost: z.number().nullable().exactOptional(),
  FaceoffsWon: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  GameID: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  Giveaways: z.number().nullable().exactOptional(),
  GlobalGameID: z.int().nullable().exactOptional(),
  GlobalOpponentID: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  Goals: z.number().nullable().exactOptional(),
  GoaltendingGoalsAgainst: z.number().nullable().exactOptional(),
  GoaltendingLosses: z.number().nullable().exactOptional(),
  GoaltendingMinutes: z.int().nullable().exactOptional(),
  GoaltendingOvertimeLosses: z.number().nullable().exactOptional(),
  GoaltendingSaves: z.number().nullable().exactOptional(),
  GoaltendingSeconds: z.int().nullable().exactOptional(),
  GoaltendingShotsAgainst: z.number().nullable().exactOptional(),
  GoaltendingShutouts: z.number().nullable().exactOptional(),
  GoaltendingWins: z.number().nullable().exactOptional(),
  HatTricks: z.number().nullable().exactOptional(),
  Hits: z.number().nullable().exactOptional(),
  HomeOrAway: z.string().nullable().exactOptional(),
  IsGameOver: z.boolean().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentID: z.int().nullable().exactOptional(),
  OvertimeLosses: z.int().nullable().exactOptional(),
  PenaltyMinutes: z.number().nullable().exactOptional(),
  PlusMinus: z.number().nullable().exactOptional(),
  PowerPlayAssists: z.number().nullable().exactOptional(),
  PowerPlayGoals: z.number().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  Seconds: z.int().nullable().exactOptional(),
  Shifts: z.number().nullable().exactOptional(),
  ShootoutGoals: z.number().nullable().exactOptional(),
  ShortHandedAssists: z.number().nullable().exactOptional(),
  ShortHandedGoals: z.number().nullable().exactOptional(),
  ShotsOnGoal: z.number().nullable().exactOptional(),
  Started: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Takeaways: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type TeamGame = z.infer<typeof TeamGameSchema>

export const TeamSeasonSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  BenchPenaltyMinutes: z.number().nullable().exactOptional(),
  Blocks: z.number().nullable().exactOptional(),
  EmptyNetGoals: z.number().nullable().exactOptional(),
  FaceoffsLost: z.number().nullable().exactOptional(),
  FaceoffsWon: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  Giveaways: z.number().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  Goals: z.number().nullable().exactOptional(),
  GoaltendingGoalsAgainst: z.number().nullable().exactOptional(),
  GoaltendingLosses: z.number().nullable().exactOptional(),
  GoaltendingMinutes: z.int().nullable().exactOptional(),
  GoaltendingOvertimeLosses: z.number().nullable().exactOptional(),
  GoaltendingSaves: z.number().nullable().exactOptional(),
  GoaltendingSeconds: z.int().nullable().exactOptional(),
  GoaltendingShotsAgainst: z.number().nullable().exactOptional(),
  GoaltendingShutouts: z.number().nullable().exactOptional(),
  GoaltendingWins: z.number().nullable().exactOptional(),
  HatTricks: z.number().nullable().exactOptional(),
  Hits: z.number().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OpponentPosition: z.string().nullable().exactOptional(),
  OpponentStat: OpponentSeasonSchema.exactOptional(),
  OvertimeLosses: z.int().nullable().exactOptional(),
  PenaltyMinutes: z.number().nullable().exactOptional(),
  PlusMinus: z.number().nullable().exactOptional(),
  PowerPlayAssists: z.number().nullable().exactOptional(),
  PowerPlayGoals: z.number().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  Seconds: z.int().nullable().exactOptional(),
  Shifts: z.number().nullable().exactOptional(),
  ShootoutGoals: z.number().nullable().exactOptional(),
  ShortHandedAssists: z.number().nullable().exactOptional(),
  ShortHandedGoals: z.number().nullable().exactOptional(),
  ShotsOnGoal: z.number().nullable().exactOptional(),
  Started: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Takeaways: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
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

export const getFormatAllTeamsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(TeamSchema),
})

export const getFormatAreAnyGamesInProgressHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.boolean(),
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: SeasonSchema,
})

export const getFormatFreeAgentsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(PlayerSchema),
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatNewsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(NewsSchema),
})

export const getFormatNewsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(NewsSchema),
})

export const getFormatNewsByPlayerIDPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
  response: z.array(NewsSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
  response: PlayerSchema,
})

export const getFormatPlayersHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(PlayerSchema),
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), team: z.string() }),
  response: z.array(PlayerSchema),
})

export const getFormatStadiumsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(StadiumSchema),
})

export const getFormatStandingsSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(StandingSchema),
})

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(TeamGameSchema),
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

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(TeamSeasonSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(TeamSchema),
})

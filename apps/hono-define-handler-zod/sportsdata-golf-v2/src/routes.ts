import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DfsSlatePlayerSchema = z.object({
  OperatorPlayerID: z.string().nullable().exactOptional(),
  OperatorPlayerName: z.string().nullable().exactOptional(),
  OperatorPosition: z.string().nullable().exactOptional(),
  OperatorRosterSlots: z.array(z.string().nullable()).exactOptional(),
  OperatorSalary: z.int().nullable().exactOptional(),
  OperatorSlatePlayerID: z.string().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  PlayerTournamentProjectionID: z.int().nullable().exactOptional(),
  RemovedByOperator: z.boolean().nullable().exactOptional(),
  SlateID: z.int().exactOptional(),
  SlatePlayerID: z.int().exactOptional(),
  SlateTournamentID: z.int().nullable().exactOptional(),
})

export type DfsSlatePlayer = z.infer<typeof DfsSlatePlayerSchema>

export const RoundSchema = z.object({
  Day: z.string().nullable().exactOptional(),
  Number: z.int().nullable().exactOptional(),
  RoundID: z.int().exactOptional(),
  TournamentID: z.int().exactOptional(),
})

export type Round = z.infer<typeof RoundSchema>

export const TournamentSchema = z.object({
  Canceled: z.boolean().nullable().exactOptional(),
  City: z.string().nullable().exactOptional(),
  Country: z.string().nullable().exactOptional(),
  Covered: z.boolean().nullable().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
  Format: z.string().nullable().exactOptional(),
  IsInProgress: z.boolean().exactOptional(),
  IsOver: z.boolean().exactOptional(),
  Location: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Par: z.int().nullable().exactOptional(),
  Purse: z.number().nullable().exactOptional(),
  Rounds: z.array(RoundSchema).exactOptional(),
  SportRadarTournamentID: z.string().nullable().exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
  StartDateTime: z.string().nullable().exactOptional(),
  State: z.string().nullable().exactOptional(),
  TimeZone: z.string().nullable().exactOptional(),
  TournamentID: z.int().exactOptional(),
  Venue: z.string().nullable().exactOptional(),
  Yards: z.int().nullable().exactOptional(),
  ZipCode: z.string().nullable().exactOptional(),
})

export type Tournament = z.infer<typeof TournamentSchema>

export const DfsSlateTournamentSchema = z.object({
  OperatorTournamentID: z.int().nullable().exactOptional(),
  RemovedByOperator: z.boolean().nullable().exactOptional(),
  SlateID: z.int().exactOptional(),
  SlateTournamentID: z.int().exactOptional(),
  Tournament: TournamentSchema.exactOptional(),
  TournamentID: z.int().nullable().exactOptional(),
})

export type DfsSlateTournament = z.infer<typeof DfsSlateTournamentSchema>

export const DfsSlateSchema = z.object({
  DfsSlatePlayers: z.array(DfsSlatePlayerSchema).exactOptional(),
  DfsSlateTournaments: z.array(DfsSlateTournamentSchema).exactOptional(),
  IsMultiDaySlate: z.boolean().nullable().exactOptional(),
  NumberOfTournaments: z.int().nullable().exactOptional(),
  Operator: z.string().nullable().exactOptional(),
  OperatorDay: z.string().nullable().exactOptional(),
  OperatorGameType: z.string().nullable().exactOptional(),
  OperatorName: z.string().nullable().exactOptional(),
  OperatorSlateID: z.int().nullable().exactOptional(),
  OperatorStartTime: z.string().nullable().exactOptional(),
  RemovedByOperator: z.boolean().nullable().exactOptional(),
  SlateID: z.int().exactOptional(),
  SlateRosterSlots: z.array(z.string().nullable()).exactOptional(),
})

export type DfsSlate = z.infer<typeof DfsSlateSchema>

export const InjurySchema = z.object({
  Active: z.boolean().exactOptional(),
  BodyPart: z.string().nullable().exactOptional(),
  ExpectedReturn: z.string().nullable().exactOptional(),
  InjuryID: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
  Status: z.string().nullable().exactOptional(),
})

export type Injury = z.infer<typeof InjurySchema>

export const PlayerHoleSchema = z.object({
  Birdie: z.boolean().exactOptional(),
  Bogey: z.boolean().exactOptional(),
  DoubleBogey: z.boolean().exactOptional(),
  DoubleEagle: z.boolean().exactOptional(),
  Eagle: z.boolean().exactOptional(),
  HoleInOne: z.boolean().exactOptional(),
  IsPar: z.boolean().exactOptional(),
  Number: z.int().nullable().exactOptional(),
  Par: z.int().nullable().exactOptional(),
  PlayerRoundID: z.int().exactOptional(),
  Score: z.int().nullable().exactOptional(),
  ToPar: z.int().nullable().exactOptional(),
  WorseThanDoubleBogey: z.boolean().exactOptional(),
})

export type PlayerHole = z.infer<typeof PlayerHoleSchema>

export const PlayerRoundSchema = z.object({
  BackNineStart: z.boolean().nullable().exactOptional(),
  Birdies: z.int().nullable().exactOptional(),
  BogeyFree: z.boolean().exactOptional(),
  Bogeys: z.int().nullable().exactOptional(),
  BounceBackCount: z.number().nullable().exactOptional(),
  ConsecutiveBirdieOrBetterCount: z.number().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DoubleBogeys: z.int().nullable().exactOptional(),
  DoubleEagles: z.int().nullable().exactOptional(),
  Eagles: z.int().nullable().exactOptional(),
  HoleInOnes: z.int().nullable().exactOptional(),
  Holes: z.array(PlayerHoleSchema).exactOptional(),
  IncludesFiveOrMoreBirdiesOrBetter: z.boolean().exactOptional(),
  IncludesStreakOfFiveBirdiesOrBetter: z.boolean().exactOptional(),
  IncludesStreakOfFourBirdiesOrBetter: z.boolean().exactOptional(),
  IncludesStreakOfSixBirdiesOrBetter: z.boolean().exactOptional(),
  IncludesStreakOfThreeBirdiesOrBetter: z.boolean().exactOptional(),
  LongestBirdieOrBetterStreak: z.number().nullable().exactOptional(),
  Number: z.int().nullable().exactOptional(),
  Par: z.int().nullable().exactOptional(),
  Pars: z.int().nullable().exactOptional(),
  PlayerRoundID: z.int().exactOptional(),
  PlayerTournamentID: z.int().exactOptional(),
  Score: z.int().nullable().exactOptional(),
  TeeTime: z.string().nullable().exactOptional(),
  TripleBogeys: z.int().nullable().exactOptional(),
  WorseThanDoubleBogey: z.int().nullable().exactOptional(),
  WorseThanTripleBogey: z.int().nullable().exactOptional(),
})

export type PlayerRound = z.infer<typeof PlayerRoundSchema>

export const PlayerTournamentSchema = z.object({
  Birdies: z.number().nullable().exactOptional(),
  BogeyFreeRounds: z.number().nullable().exactOptional(),
  Bogeys: z.number().nullable().exactOptional(),
  BounceBackCount: z.number().nullable().exactOptional(),
  ConsecutiveBirdieOrBetterCount: z.number().nullable().exactOptional(),
  Country: z.string().nullable().exactOptional(),
  DoubleBogeys: z.number().nullable().exactOptional(),
  DoubleEagles: z.number().nullable().exactOptional(),
  DraftKingsSalary: z.int().nullable().exactOptional(),
  Eagles: z.number().nullable().exactOptional(),
  Earnings: z.number().nullable().exactOptional(),
  FanDuelSalary: z.int().nullable().exactOptional(),
  FantasyDraftSalary: z.int().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FedExPoints: z.int().nullable().exactOptional(),
  HoleInOnes: z.number().nullable().exactOptional(),
  IsAlternate: z.boolean().nullable().exactOptional(),
  IsWithdrawn: z.boolean().exactOptional(),
  MadeCut: z.number().nullable().exactOptional(),
  MadeCutDidNotFinish: z.boolean().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OddsToWin: z.number().nullable().exactOptional(),
  OddsToWinDescription: z.string().nullable().exactOptional(),
  Pars: z.number().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  PlayerTournamentID: z.int().exactOptional(),
  Rank: z.int().nullable().exactOptional(),
  Rounds: z.array(PlayerRoundSchema).exactOptional(),
  RoundsUnderSeventy: z.number().nullable().exactOptional(),
  RoundsWithFiveOrMoreBirdiesOrBetter: z.number().nullable().exactOptional(),
  StreaksOfFiveBirdiesOrBetter: z.number().nullable().exactOptional(),
  StreaksOfFourBirdiesOrBetter: z.number().nullable().exactOptional(),
  StreaksOfSixBirdiesOrBetter: z.number().nullable().exactOptional(),
  StreaksOfThreeBirdiesOrBetter: z.number().nullable().exactOptional(),
  TeeTime: z.string().nullable().exactOptional(),
  TotalScore: z.number().nullable().exactOptional(),
  TotalStrokes: z.number().nullable().exactOptional(),
  TotalThrough: z.int().nullable().exactOptional(),
  TournamentID: z.int().exactOptional(),
  TournamentStatus: z.string().nullable().exactOptional(),
  TripleBogeys: z.number().nullable().exactOptional(),
  Win: z.number().nullable().exactOptional(),
  WorseThanDoubleBogey: z.number().nullable().exactOptional(),
  WorseThanTripleBogey: z.number().nullable().exactOptional(),
})

export type PlayerTournament = z.infer<typeof PlayerTournamentSchema>

export const LeaderboardSchema = z.object({
  Players: z.array(PlayerTournamentSchema).exactOptional(),
  Tournament: TournamentSchema.exactOptional(),
})

export type Leaderboard = z.infer<typeof LeaderboardSchema>

export const NewsSchema = z.object({
  Author: z.string().nullable().exactOptional(),
  Categories: z.string().nullable().exactOptional(),
  Content: z.string().nullable().exactOptional(),
  NewsID: z.int().exactOptional(),
  OriginalSource: z.string().nullable().exactOptional(),
  OriginalSourceUrl: z.string().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  Source: z.string().nullable().exactOptional(),
  TermsOfUse: z.string().nullable().exactOptional(),
  Title: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Url: z.string().nullable().exactOptional(),
})

export type News = z.infer<typeof NewsSchema>

export const PlayerSchema = z.object({
  BirthCity: z.string().nullable().exactOptional(),
  BirthDate: z.string().nullable().exactOptional(),
  BirthState: z.string().nullable().exactOptional(),
  College: z.string().nullable().exactOptional(),
  Country: z.string().nullable().exactOptional(),
  DraftKingsName: z.string().nullable().exactOptional(),
  DraftKingsPlayerID: z.int().nullable().exactOptional(),
  FanDuelName: z.string().nullable().exactOptional(),
  FanDuelPlayerID: z.int().nullable().exactOptional(),
  FantasyAlarmPlayerID: z.int().nullable().exactOptional(),
  FantasyDraftName: z.string().nullable().exactOptional(),
  FantasyDraftPlayerID: z.int().nullable().exactOptional(),
  FirstName: z.string().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  PgaDebut: z.int().nullable().exactOptional(),
  PgaTourPlayerID: z.int().nullable().exactOptional(),
  PhotoUrl: z.string().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  RotoWirePlayerID: z.int().nullable().exactOptional(),
  RotoworldPlayerID: z.int().nullable().exactOptional(),
  SportRadarPlayerID: z.string().nullable().exactOptional(),
  Swings: z.string().nullable().exactOptional(),
  Weight: z.int().nullable().exactOptional(),
  YahooPlayerID: z.int().nullable().exactOptional(),
})

export type Player = z.infer<typeof PlayerSchema>

export const PlayerSeasonSchema = z.object({
  AveragePoints: z.number().nullable().exactOptional(),
  Events: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  PlayerSeasonID: z.int().exactOptional(),
  PointsGained: z.number().nullable().exactOptional(),
  PointsLost: z.number().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  TotalPoints: z.number().nullable().exactOptional(),
  WorldGolfRank: z.int().nullable().exactOptional(),
  WorldGolfRankLastWeek: z.int().nullable().exactOptional(),
})

export type PlayerSeason = z.infer<typeof PlayerSeasonSchema>

export const PlayerTournamentProjectionSchema = z.object({
  Birdies: z.number().nullable().exactOptional(),
  BogeyFreeRounds: z.number().nullable().exactOptional(),
  Bogeys: z.number().nullable().exactOptional(),
  BounceBackCount: z.number().nullable().exactOptional(),
  ConsecutiveBirdieOrBetterCount: z.number().nullable().exactOptional(),
  Country: z.string().nullable().exactOptional(),
  DoubleBogeys: z.number().nullable().exactOptional(),
  DoubleEagles: z.number().nullable().exactOptional(),
  DraftKingsSalary: z.int().nullable().exactOptional(),
  Eagles: z.number().nullable().exactOptional(),
  Earnings: z.number().nullable().exactOptional(),
  FanDuelSalary: z.int().nullable().exactOptional(),
  FantasyDraftSalary: z.int().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FedExPoints: z.int().nullable().exactOptional(),
  HoleInOnes: z.number().nullable().exactOptional(),
  IsAlternate: z.boolean().nullable().exactOptional(),
  IsWithdrawn: z.boolean().exactOptional(),
  MadeCut: z.number().nullable().exactOptional(),
  MadeCutDidNotFinish: z.boolean().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OddsToWin: z.number().nullable().exactOptional(),
  OddsToWinDescription: z.string().nullable().exactOptional(),
  Pars: z.number().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  PlayerTournamentID: z.int().exactOptional(),
  Rank: z.int().nullable().exactOptional(),
  Rounds: z.array(PlayerRoundSchema).exactOptional(),
  RoundsUnderSeventy: z.number().nullable().exactOptional(),
  RoundsWithFiveOrMoreBirdiesOrBetter: z.number().nullable().exactOptional(),
  StreaksOfFiveBirdiesOrBetter: z.number().nullable().exactOptional(),
  StreaksOfFourBirdiesOrBetter: z.number().nullable().exactOptional(),
  StreaksOfSixBirdiesOrBetter: z.number().nullable().exactOptional(),
  StreaksOfThreeBirdiesOrBetter: z.number().nullable().exactOptional(),
  TeeTime: z.string().nullable().exactOptional(),
  TotalScore: z.number().nullable().exactOptional(),
  TotalStrokes: z.number().nullable().exactOptional(),
  TotalThrough: z.int().nullable().exactOptional(),
  TournamentID: z.int().exactOptional(),
  TournamentStatus: z.string().nullable().exactOptional(),
  TripleBogeys: z.number().nullable().exactOptional(),
  Win: z.number().nullable().exactOptional(),
  WorseThanDoubleBogey: z.number().nullable().exactOptional(),
  WorseThanTripleBogey: z.number().nullable().exactOptional(),
})

export type PlayerTournamentProjection = z.infer<typeof PlayerTournamentProjectionSchema>

export const SeasonSchema = z.object({
  Description: z.string().nullable().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
  SeasonID: z.int().exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
})

export type Season = z.infer<typeof SeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatCurrentSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: SeasonSchema,
})

export const getFormatDfsSlatesByTournamentTournamentidHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }),
  response: z.array(DfsSlateSchema),
})

export const getFormatInjuriesHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(InjurySchema),
})

export const getFormatInjuriesByHistoricalHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(InjurySchema),
})

export const getFormatLeaderboardTournamentidHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }),
  response: LeaderboardSchema,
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

export const getFormatPlayerSeasonStatsSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(PlayerSeasonSchema),
})

export const getFormatPlayerTournamentProjectionStatsTournamentidHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }),
  response: z.array(PlayerTournamentProjectionSchema),
})

export const getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    tournamentid: z.string(),
    playerid: z.string(),
  }),
  response: PlayerTournamentSchema,
})

export const getFormatPlayersHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(PlayerSchema),
})

export const getFormatTournamentsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(TournamentSchema),
})

export const getFormatTournamentsSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(TournamentSchema),
})

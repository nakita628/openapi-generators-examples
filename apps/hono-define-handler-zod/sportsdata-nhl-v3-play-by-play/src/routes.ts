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

export const PlaySchema = z.object({
  AwayTeamScore: z.int().nullable().exactOptional(),
  Category: z.string().nullable().exactOptional(),
  ClockMinutes: z.int().nullable().exactOptional(),
  ClockSeconds: z.int().nullable().exactOptional(),
  Created: z.string().nullable().exactOptional(),
  Description: z.string().nullable().exactOptional(),
  FirstAssistedByPlayerID: z.int().nullable().exactOptional(),
  HomeTeamScore: z.int().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentID: z.int().nullable().exactOptional(),
  OpposingPlayerID: z.int().nullable().exactOptional(),
  PeriodID: z.int().exactOptional(),
  PeriodName: z.string().nullable().exactOptional(),
  PlayID: z.int().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  PowerPlayTeam: z.string().nullable().exactOptional(),
  PowerPlayTeamID: z.int().nullable().exactOptional(),
  SecondAssistedByPlayerID: z.int().nullable().exactOptional(),
  Sequence: z.int().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
})

export type Play = z.infer<typeof PlaySchema>

export const PlayByPlaySchema = z.object({
  Game: GameSchema.exactOptional(),
  Plays: z.array(PlaySchema).exactOptional(),
})

export type PlayByPlay = z.infer<typeof PlayByPlaySchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatPlayByPlayGameidHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), gameid: z.string() }),
  response: PlayByPlaySchema,
})

export const getFormatPlayByPlayDeltaDateMinutesHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    date: z.string(),
    minutes: z.string(),
  }),
  response: z.array(PlayByPlaySchema),
})

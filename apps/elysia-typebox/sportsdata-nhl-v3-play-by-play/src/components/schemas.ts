import { t } from 'elysia'

export const PenaltySchema = t.Object({
  BenchPenaltyServedByPlayerID: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  ),
  Description: t.Optional(t.Union([t.String(), t.Null()])),
  DrawnByPlayerID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  DrawnByTeamID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  IsBenchPenalty: t.Optional(t.Union([t.Boolean(), t.Null()])),
  PenalizedPlayerID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  PenalizedTeamID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  PenaltyID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  PenaltyMinutes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  PeriodID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Sequence: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  TimeRemainingMinutes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  TimeRemainingSeconds: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const ScoringPlaySchema = t.Object({
  AllowedByTeamID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  AssistedByPlayerID1: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  AssistedByPlayerID2: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  AwayTeamScore: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  EmptyNet: t.Optional(t.Union([t.Boolean(), t.Null()])),
  HomeTeamScore: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  PeriodID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  PowerPlay: t.Optional(t.Union([t.Boolean(), t.Null()])),
  ScoredByPlayerID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ScoredByTeamID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ScoringPlayID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Sequence: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ShortHanded: t.Optional(t.Union([t.Boolean(), t.Null()])),
  TimeRemainingMinutes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  TimeRemainingSeconds: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const PeriodSchema = t.Object({
  AwayScore: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  GameID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  HomeScore: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  Name: t.Optional(t.Union([t.String(), t.Null()])),
  Penalties: t.Optional(t.Array(PenaltySchema)),
  PeriodID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ScoringPlays: t.Optional(t.Array(ScoringPlaySchema)),
})

export const SeriesSchema = t.Object({
  AwayTeamWins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  GameNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  HomeTeamWins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  MaxLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GameSchema = t.Object({
  Attendance: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  AwayRotationNumber: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  AwayTeam: t.Optional(t.Union([t.String(), t.Null()])),
  AwayTeamID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  AwayTeamMoneyLine: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  AwayTeamScore: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  Channel: t.Optional(t.Union([t.String(), t.Null()])),
  DateTime: t.Optional(t.Union([t.String(), t.Null()])),
  DateTimeUTC: t.Optional(t.Union([t.String(), t.Null()])),
  Day: t.Optional(t.Union([t.String(), t.Null()])),
  GameEndDateTime: t.Optional(t.Union([t.String(), t.Null()])),
  GameID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  GlobalAwayTeamID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  GlobalGameID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  GlobalHomeTeamID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  HomeRotationNumber: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  HomeTeam: t.Optional(t.Union([t.String(), t.Null()])),
  HomeTeamID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  HomeTeamMoneyLine: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  HomeTeamScore: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  IsClosed: t.Optional(t.Union([t.Boolean(), t.Null()])),
  LastPlay: t.Optional(t.Union([t.String(), t.Null()])),
  NeutralVenue: t.Optional(t.Union([t.Boolean(), t.Null()])),
  OverPayout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  OverUnder: t.Optional(t.Union([t.Number(), t.Null()])),
  Period: t.Optional(t.Union([t.String(), t.Null()])),
  Periods: t.Optional(t.Array(PeriodSchema)),
  PointSpread: t.Optional(t.Union([t.Number(), t.Null()])),
  PointSpreadAwayTeamMoneyLine: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  ),
  PointSpreadHomeTeamMoneyLine: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  ),
  Season: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  SeasonType: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  SeriesInfo: t.Optional(SeriesSchema),
  StadiumID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  Status: t.Optional(t.Union([t.String(), t.Null()])),
  TimeRemainingMinutes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  TimeRemainingSeconds: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  UnderPayout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  Updated: t.Optional(t.Union([t.String(), t.Null()])),
})

export const PlaySchema = t.Object({
  AwayTeamScore: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  Category: t.Optional(t.Union([t.String(), t.Null()])),
  ClockMinutes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ClockSeconds: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  Created: t.Optional(t.Union([t.String(), t.Null()])),
  Description: t.Optional(t.Union([t.String(), t.Null()])),
  FirstAssistedByPlayerID: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  ),
  HomeTeamScore: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  Opponent: t.Optional(t.Union([t.String(), t.Null()])),
  OpponentID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  OpposingPlayerID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  PeriodID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  PeriodName: t.Optional(t.Union([t.String(), t.Null()])),
  PlayID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  PlayerID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  PowerPlayTeam: t.Optional(t.Union([t.String(), t.Null()])),
  PowerPlayTeamID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  SecondAssistedByPlayerID: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  ),
  Sequence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Team: t.Optional(t.Union([t.String(), t.Null()])),
  TeamID: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  Type: t.Optional(t.Union([t.String(), t.Null()])),
  Updated: t.Optional(t.Union([t.String(), t.Null()])),
})

export const PlayByPlaySchema = t.Object({
  Game: t.Optional(GameSchema),
  Plays: t.Optional(t.Array(PlaySchema)),
})

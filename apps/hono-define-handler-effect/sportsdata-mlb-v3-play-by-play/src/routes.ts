import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const InningSchema = Schema.Struct({
  AwayTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InningID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  InningNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Inning = Schema.Schema.Type<typeof InningSchema>

export const SeriesSchema = Schema.Struct({
  AwayTeamWins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GameNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeTeamWins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MaxLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Series = Schema.Schema.Type<typeof SeriesSchema>

export const GameSchema = Schema.Struct({
  Attendance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamErrors: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamProbablePitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamStartingPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamStartingPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Balls: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Channel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentHitter: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentHitterID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CurrentHittingTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CurrentPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CurrentPitchingTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTimeUTC: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DueUpHitterID1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DueUpHitterID2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DueUpHitterID3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ForecastTempHigh: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastTempLow: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindChill: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindDirection: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameEndDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalAwayTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalGameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalHomeTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamErrors: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamProbablePitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamStartingPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamStartingPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Inning: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InningDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InningHalf: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Innings: Schema.optionalKey(Schema.Array(InningSchema)),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  LastPlay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LosingPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LosingPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  NeutralVenue: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Outs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpreadAwayTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  PointSpreadHomeTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  RescheduledFromGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RescheduledGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RunnerOnFirst: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  RunnerOnSecond: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  RunnerOnThird: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SavingPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SavingPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeriesInfo: Schema.optionalKey(SeriesSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Strikes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UnderPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WinningPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WinningPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const PitchSchema = Schema.Struct({
  Ball: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  BallsBeforePitch: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Foul: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  HitterID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Looking: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Outs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitchID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PitchNumberThisAtBat: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Strike: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  StrikesBeforePitch: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Swinging: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})

export type Pitch = Schema.Schema.Type<typeof PitchSchema>

export const PlaySchema = Schema.Struct({
  AtBat: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  AwayTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Balls: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Error: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Hit: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  HitterBatHand: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HitterID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HitterName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HitterPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HitterTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InningBatterNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InningHalf: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InningID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  InningNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  NumberOfOutsOnPlay: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Out: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Outs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitchNumberThisAtBat: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitcherName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PitcherTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitcherThrowHand: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Pitches: Schema.optionalKey(Schema.Array(PitchSchema)),
  PlayID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Result: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Runner1ID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Runner2ID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Runner3ID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RunsBattedIn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Sacrifice: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Strikeout: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Strikes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Walk: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})

export type Play = Schema.Schema.Type<typeof PlaySchema>

export const PlayByPlaySchema = Schema.Struct({
  Game: Schema.optionalKey(GameSchema),
  Plays: Schema.optionalKey(Schema.Array(PlaySchema)),
})

export type PlayByPlay = Schema.Schema.Type<typeof PlayByPlaySchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatPlayByPlayGameidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      gameid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayByPlaySchema),
})

export const getFormatPlayByPlayDeltaDateMinutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
      minutes: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayByPlaySchema)),
})

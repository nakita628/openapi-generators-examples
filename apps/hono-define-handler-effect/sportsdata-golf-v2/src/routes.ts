import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const DfsSlatePlayerSchema = Schema.Struct({
  OperatorPlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorPlayerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorRosterSlots: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
  OperatorSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OperatorSlatePlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerTournamentProjectionID: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  RemovedByOperator: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SlateID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlatePlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlateTournamentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type DfsSlatePlayer = Schema.Schema.Type<typeof DfsSlatePlayerSchema>

export const RoundSchema = Schema.Struct({
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RoundID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TournamentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Round = Schema.Schema.Type<typeof RoundSchema>

export const TournamentSchema = Schema.Struct({
  Canceled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Covered: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  EndDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Format: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsInProgress: Schema.optionalKey(Schema.Boolean),
  IsOver: Schema.optionalKey(Schema.Boolean),
  Location: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Par: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Purse: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Rounds: Schema.optionalKey(Schema.Array(RoundSchema)),
  SportRadarTournamentID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StartDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  State: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeZone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TournamentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Venue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Yards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ZipCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Tournament = Schema.Schema.Type<typeof TournamentSchema>

export const DfsSlateTournamentSchema = Schema.Struct({
  OperatorTournamentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RemovedByOperator: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SlateID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlateTournamentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Tournament: Schema.optionalKey(TournamentSchema),
  TournamentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type DfsSlateTournament = Schema.Schema.Type<typeof DfsSlateTournamentSchema>

export const DfsSlateSchema = Schema.Struct({
  DfsSlatePlayers: Schema.optionalKey(Schema.Array(DfsSlatePlayerSchema)),
  DfsSlateTournaments: Schema.optionalKey(Schema.Array(DfsSlateTournamentSchema)),
  IsMultiDaySlate: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  NumberOfTournaments: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Operator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorDay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorGameType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorSlateID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OperatorStartTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RemovedByOperator: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SlateID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlateRosterSlots: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
})

export type DfsSlate = Schema.Schema.Type<typeof DfsSlateSchema>

export const InjurySchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  BodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ExpectedReturn: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Injury = Schema.Schema.Type<typeof InjurySchema>

export const PlayerHoleSchema = Schema.Struct({
  Birdie: Schema.optionalKey(Schema.Boolean),
  Bogey: Schema.optionalKey(Schema.Boolean),
  DoubleBogey: Schema.optionalKey(Schema.Boolean),
  DoubleEagle: Schema.optionalKey(Schema.Boolean),
  Eagle: Schema.optionalKey(Schema.Boolean),
  HoleInOne: Schema.optionalKey(Schema.Boolean),
  IsPar: Schema.optionalKey(Schema.Boolean),
  Number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Par: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerRoundID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Score: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ToPar: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  WorseThanDoubleBogey: Schema.optionalKey(Schema.Boolean),
})

export type PlayerHole = Schema.Schema.Type<typeof PlayerHoleSchema>

export const PlayerRoundSchema = Schema.Struct({
  BackNineStart: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Birdies: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BogeyFree: Schema.optionalKey(Schema.Boolean),
  Bogeys: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BounceBackCount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ConsecutiveBirdieOrBetterCount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DoubleBogeys: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DoubleEagles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Eagles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HoleInOnes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Holes: Schema.optionalKey(Schema.Array(PlayerHoleSchema)),
  IncludesFiveOrMoreBirdiesOrBetter: Schema.optionalKey(Schema.Boolean),
  IncludesStreakOfFiveBirdiesOrBetter: Schema.optionalKey(Schema.Boolean),
  IncludesStreakOfFourBirdiesOrBetter: Schema.optionalKey(Schema.Boolean),
  IncludesStreakOfSixBirdiesOrBetter: Schema.optionalKey(Schema.Boolean),
  IncludesStreakOfThreeBirdiesOrBetter: Schema.optionalKey(Schema.Boolean),
  LongestBirdieOrBetterStreak: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Par: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Pars: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerRoundID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerTournamentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Score: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeeTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TripleBogeys: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  WorseThanDoubleBogey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  WorseThanTripleBogey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerRound = Schema.Schema.Type<typeof PlayerRoundSchema>

export const PlayerTournamentSchema = Schema.Struct({
  Birdies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BogeyFreeRounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Bogeys: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BounceBackCount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ConsecutiveBirdieOrBetterCount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DoubleBogeys: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleEagles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Eagles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Earnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FedExPoints: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HoleInOnes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsAlternate: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  IsWithdrawn: Schema.optionalKey(Schema.Boolean),
  MadeCut: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MadeCutDidNotFinish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OddsToWin: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OddsToWinDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Pars: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerTournamentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Rank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Rounds: Schema.optionalKey(Schema.Array(PlayerRoundSchema)),
  RoundsUnderSeventy: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RoundsWithFiveOrMoreBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StreaksOfFiveBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StreaksOfFourBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StreaksOfSixBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StreaksOfThreeBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TeeTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TotalScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalStrokes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalThrough: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TournamentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TournamentStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TripleBogeys: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Win: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WorseThanDoubleBogey: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WorseThanTripleBogey: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type PlayerTournament = Schema.Schema.Type<typeof PlayerTournamentSchema>

export const LeaderboardSchema = Schema.Struct({
  Players: Schema.optionalKey(Schema.Array(PlayerTournamentSchema)),
  Tournament: Schema.optionalKey(TournamentSchema),
})

export type Leaderboard = Schema.Schema.Type<typeof LeaderboardSchema>

export const NewsSchema = Schema.Struct({
  Author: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Categories: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Content: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NewsID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OriginalSource: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OriginalSourceUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Source: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TermsOfUse: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Url: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type News = Schema.Schema.Type<typeof NewsSchema>

export const PlayerSchema = Schema.Struct({
  BirthCity: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthState: Schema.optionalKey(Schema.NullOr(Schema.String)),
  College: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FanDuelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyAlarmPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyDraftPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PgaDebut: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PgaTourPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PhotoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  RotoWirePlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RotoworldPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SportRadarPlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Swings: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YahooPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const PlayerSeasonSchema = Schema.Struct({
  AveragePoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Events: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerSeasonID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PointsGained: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointsLost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TotalPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WorldGolfRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  WorldGolfRankLastWeek: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerSeason = Schema.Schema.Type<typeof PlayerSeasonSchema>

export const PlayerTournamentProjectionSchema = Schema.Struct({
  Birdies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BogeyFreeRounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Bogeys: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BounceBackCount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ConsecutiveBirdieOrBetterCount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DoubleBogeys: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleEagles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Eagles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Earnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FedExPoints: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HoleInOnes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsAlternate: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  IsWithdrawn: Schema.optionalKey(Schema.Boolean),
  MadeCut: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MadeCutDidNotFinish: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OddsToWin: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OddsToWinDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Pars: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerTournamentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Rank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Rounds: Schema.optionalKey(Schema.Array(PlayerRoundSchema)),
  RoundsUnderSeventy: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RoundsWithFiveOrMoreBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StreaksOfFiveBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StreaksOfFourBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StreaksOfSixBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StreaksOfThreeBirdiesOrBetter: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TeeTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TotalScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalStrokes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalThrough: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TournamentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TournamentStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TripleBogeys: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Win: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WorseThanDoubleBogey: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WorseThanTripleBogey: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type PlayerTournamentProjection = Schema.Schema.Type<typeof PlayerTournamentProjectionSchema>

export const SeasonSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  EndDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SeasonID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatCurrentSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeasonSchema),
})

export const getFormatDfsSlatesByTournamentTournamentidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      tournamentid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DfsSlateSchema)),
})

export const getFormatInjuriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InjurySchema)),
})

export const getFormatInjuriesByHistoricalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InjurySchema)),
})

export const getFormatLeaderboardTournamentidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      tournamentid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(LeaderboardSchema),
})

export const getFormatNewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
})

export const getFormatNewsByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
})

export const getFormatNewsByPlayerIDPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerSchema),
})

export const getFormatPlayerSeasonStatsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)),
})

export const getFormatPlayerTournamentProjectionStatsTournamentidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      tournamentid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerTournamentProjectionSchema)),
})

export const getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      tournamentid: Schema.String,
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerTournamentSchema),
})

export const getFormatPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatTournamentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TournamentSchema)),
})

export const getFormatTournamentsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TournamentSchema)),
})

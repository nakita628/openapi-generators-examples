import * as v from 'valibot'

export const DfsSlatePlayerSchema = v.pipe(
  v.partial(
    v.object({
      OperatorPlayerID: v.nullable(v.string()),
      OperatorPlayerName: v.nullable(v.string()),
      OperatorPosition: v.nullable(v.string()),
      OperatorRosterSlots: v.array(v.nullable(v.string())),
      OperatorSalary: v.nullable(v.pipe(v.number(), v.integer())),
      OperatorSlatePlayerID: v.nullable(v.string()),
      PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      PlayerTournamentProjectionID: v.nullable(v.pipe(v.number(), v.integer())),
      RemovedByOperator: v.nullable(v.boolean()),
      SlateID: v.pipe(v.number(), v.integer()),
      SlatePlayerID: v.pipe(v.number(), v.integer()),
      SlateTournamentID: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'DfsSlatePlayer' }),
)

export type DfsSlatePlayer = v.InferOutput<typeof DfsSlatePlayerSchema>

export const RoundSchema = v.pipe(
  v.partial(
    v.object({
      Day: v.nullable(v.string()),
      Number: v.nullable(v.pipe(v.number(), v.integer())),
      RoundID: v.pipe(v.number(), v.integer()),
      TournamentID: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Round' }),
)

export type Round = v.InferOutput<typeof RoundSchema>

export const TournamentSchema = v.pipe(
  v.partial(
    v.object({
      Canceled: v.nullable(v.boolean()),
      City: v.nullable(v.string()),
      Country: v.nullable(v.string()),
      Covered: v.nullable(v.boolean()),
      EndDate: v.nullable(v.string()),
      Format: v.nullable(v.string()),
      IsInProgress: v.boolean(),
      IsOver: v.boolean(),
      Location: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Par: v.nullable(v.pipe(v.number(), v.integer())),
      Purse: v.nullable(v.number()),
      Rounds: v.array(RoundSchema),
      SportRadarTournamentID: v.nullable(v.string()),
      StartDate: v.nullable(v.string()),
      StartDateTime: v.nullable(v.string()),
      State: v.nullable(v.string()),
      TimeZone: v.nullable(v.string()),
      TournamentID: v.pipe(v.number(), v.integer()),
      Venue: v.nullable(v.string()),
      Yards: v.nullable(v.pipe(v.number(), v.integer())),
      ZipCode: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Tournament' }),
)

export type Tournament = v.InferOutput<typeof TournamentSchema>

export const DfsSlateTournamentSchema = v.pipe(
  v.partial(
    v.object({
      OperatorTournamentID: v.nullable(v.pipe(v.number(), v.integer())),
      RemovedByOperator: v.nullable(v.boolean()),
      SlateID: v.pipe(v.number(), v.integer()),
      SlateTournamentID: v.pipe(v.number(), v.integer()),
      Tournament: TournamentSchema,
      TournamentID: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'DfsSlateTournament' }),
)

export type DfsSlateTournament = v.InferOutput<typeof DfsSlateTournamentSchema>

export const DfsSlateSchema = v.pipe(
  v.partial(
    v.object({
      DfsSlatePlayers: v.array(DfsSlatePlayerSchema),
      DfsSlateTournaments: v.array(DfsSlateTournamentSchema),
      IsMultiDaySlate: v.nullable(v.boolean()),
      NumberOfTournaments: v.nullable(v.pipe(v.number(), v.integer())),
      Operator: v.nullable(v.string()),
      OperatorDay: v.nullable(v.string()),
      OperatorGameType: v.nullable(v.string()),
      OperatorName: v.nullable(v.string()),
      OperatorSlateID: v.nullable(v.pipe(v.number(), v.integer())),
      OperatorStartTime: v.nullable(v.string()),
      RemovedByOperator: v.nullable(v.boolean()),
      SlateID: v.pipe(v.number(), v.integer()),
      SlateRosterSlots: v.array(v.nullable(v.string())),
    }),
  ),
  v.metadata({ ref: 'DfsSlate' }),
)

export type DfsSlate = v.InferOutput<typeof DfsSlateSchema>

export const InjurySchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      BodyPart: v.nullable(v.string()),
      ExpectedReturn: v.nullable(v.string()),
      InjuryID: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      PlayerID: v.pipe(v.number(), v.integer()),
      StartDate: v.nullable(v.string()),
      Status: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Injury' }),
)

export type Injury = v.InferOutput<typeof InjurySchema>

export const PlayerHoleSchema = v.pipe(
  v.partial(
    v.object({
      Birdie: v.boolean(),
      Bogey: v.boolean(),
      DoubleBogey: v.boolean(),
      DoubleEagle: v.boolean(),
      Eagle: v.boolean(),
      HoleInOne: v.boolean(),
      IsPar: v.boolean(),
      Number: v.nullable(v.pipe(v.number(), v.integer())),
      Par: v.nullable(v.pipe(v.number(), v.integer())),
      PlayerRoundID: v.pipe(v.number(), v.integer()),
      Score: v.nullable(v.pipe(v.number(), v.integer())),
      ToPar: v.nullable(v.pipe(v.number(), v.integer())),
      WorseThanDoubleBogey: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'PlayerHole' }),
)

export type PlayerHole = v.InferOutput<typeof PlayerHoleSchema>

export const PlayerRoundSchema = v.pipe(
  v.partial(
    v.object({
      BackNineStart: v.nullable(v.boolean()),
      Birdies: v.nullable(v.pipe(v.number(), v.integer())),
      BogeyFree: v.boolean(),
      Bogeys: v.nullable(v.pipe(v.number(), v.integer())),
      BounceBackCount: v.nullable(v.number()),
      ConsecutiveBirdieOrBetterCount: v.nullable(v.number()),
      Day: v.nullable(v.string()),
      DoubleBogeys: v.nullable(v.pipe(v.number(), v.integer())),
      DoubleEagles: v.nullable(v.pipe(v.number(), v.integer())),
      Eagles: v.nullable(v.pipe(v.number(), v.integer())),
      HoleInOnes: v.nullable(v.pipe(v.number(), v.integer())),
      Holes: v.array(PlayerHoleSchema),
      IncludesFiveOrMoreBirdiesOrBetter: v.boolean(),
      IncludesStreakOfFiveBirdiesOrBetter: v.boolean(),
      IncludesStreakOfFourBirdiesOrBetter: v.boolean(),
      IncludesStreakOfSixBirdiesOrBetter: v.boolean(),
      IncludesStreakOfThreeBirdiesOrBetter: v.boolean(),
      LongestBirdieOrBetterStreak: v.nullable(v.number()),
      Number: v.nullable(v.pipe(v.number(), v.integer())),
      Par: v.nullable(v.pipe(v.number(), v.integer())),
      Pars: v.nullable(v.pipe(v.number(), v.integer())),
      PlayerRoundID: v.pipe(v.number(), v.integer()),
      PlayerTournamentID: v.pipe(v.number(), v.integer()),
      Score: v.nullable(v.pipe(v.number(), v.integer())),
      TeeTime: v.nullable(v.string()),
      TripleBogeys: v.nullable(v.pipe(v.number(), v.integer())),
      WorseThanDoubleBogey: v.nullable(v.pipe(v.number(), v.integer())),
      WorseThanTripleBogey: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'PlayerRound' }),
)

export type PlayerRound = v.InferOutput<typeof PlayerRoundSchema>

export const PlayerTournamentSchema = v.pipe(
  v.partial(
    v.object({
      Birdies: v.nullable(v.number()),
      BogeyFreeRounds: v.nullable(v.number()),
      Bogeys: v.nullable(v.number()),
      BounceBackCount: v.nullable(v.number()),
      ConsecutiveBirdieOrBetterCount: v.nullable(v.number()),
      Country: v.nullable(v.string()),
      DoubleBogeys: v.nullable(v.number()),
      DoubleEagles: v.nullable(v.number()),
      DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
      Eagles: v.nullable(v.number()),
      Earnings: v.nullable(v.number()),
      FanDuelSalary: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyDraftSalary: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsFantasyDraft: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      FedExPoints: v.nullable(v.pipe(v.number(), v.integer())),
      HoleInOnes: v.nullable(v.number()),
      IsAlternate: v.nullable(v.boolean()),
      IsWithdrawn: v.boolean(),
      MadeCut: v.nullable(v.number()),
      MadeCutDidNotFinish: v.nullable(v.boolean()),
      Name: v.nullable(v.string()),
      OddsToWin: v.nullable(v.number()),
      OddsToWinDescription: v.nullable(v.string()),
      Pars: v.nullable(v.number()),
      PlayerID: v.pipe(v.number(), v.integer()),
      PlayerTournamentID: v.pipe(v.number(), v.integer()),
      Rank: v.nullable(v.pipe(v.number(), v.integer())),
      Rounds: v.array(PlayerRoundSchema),
      RoundsUnderSeventy: v.nullable(v.number()),
      RoundsWithFiveOrMoreBirdiesOrBetter: v.nullable(v.number()),
      StreaksOfFiveBirdiesOrBetter: v.nullable(v.number()),
      StreaksOfFourBirdiesOrBetter: v.nullable(v.number()),
      StreaksOfSixBirdiesOrBetter: v.nullable(v.number()),
      StreaksOfThreeBirdiesOrBetter: v.nullable(v.number()),
      TeeTime: v.nullable(v.string()),
      TotalScore: v.nullable(v.number()),
      TotalStrokes: v.nullable(v.number()),
      TotalThrough: v.nullable(v.pipe(v.number(), v.integer())),
      TournamentID: v.pipe(v.number(), v.integer()),
      TournamentStatus: v.nullable(v.string()),
      TripleBogeys: v.nullable(v.number()),
      Win: v.nullable(v.number()),
      WorseThanDoubleBogey: v.nullable(v.number()),
      WorseThanTripleBogey: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'PlayerTournament' }),
)

export type PlayerTournament = v.InferOutput<typeof PlayerTournamentSchema>

export const LeaderboardSchema = v.pipe(
  v.partial(v.object({ Players: v.array(PlayerTournamentSchema), Tournament: TournamentSchema })),
  v.metadata({ ref: 'Leaderboard' }),
)

export type Leaderboard = v.InferOutput<typeof LeaderboardSchema>

export const NewsSchema = v.pipe(
  v.partial(
    v.object({
      Author: v.nullable(v.string()),
      Categories: v.nullable(v.string()),
      Content: v.nullable(v.string()),
      NewsID: v.pipe(v.number(), v.integer()),
      OriginalSource: v.nullable(v.string()),
      OriginalSourceUrl: v.nullable(v.string()),
      PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      Source: v.nullable(v.string()),
      TermsOfUse: v.nullable(v.string()),
      Title: v.nullable(v.string()),
      Updated: v.nullable(v.string()),
      Url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'News' }),
)

export type News = v.InferOutput<typeof NewsSchema>

export const PlayerSchema = v.pipe(
  v.partial(
    v.object({
      BirthCity: v.nullable(v.string()),
      BirthDate: v.nullable(v.string()),
      BirthState: v.nullable(v.string()),
      College: v.nullable(v.string()),
      Country: v.nullable(v.string()),
      DraftKingsName: v.nullable(v.string()),
      DraftKingsPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      FanDuelName: v.nullable(v.string()),
      FanDuelPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyAlarmPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyDraftName: v.nullable(v.string()),
      FantasyDraftPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      FirstName: v.nullable(v.string()),
      LastName: v.nullable(v.string()),
      PgaDebut: v.nullable(v.pipe(v.number(), v.integer())),
      PgaTourPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      PhotoUrl: v.nullable(v.string()),
      PlayerID: v.pipe(v.number(), v.integer()),
      RotoWirePlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      RotoworldPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      SportRadarPlayerID: v.nullable(v.string()),
      Swings: v.nullable(v.string()),
      Weight: v.nullable(v.pipe(v.number(), v.integer())),
      YahooPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'Player' }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const PlayerSeasonSchema = v.pipe(
  v.partial(
    v.object({
      AveragePoints: v.nullable(v.number()),
      Events: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      PlayerID: v.pipe(v.number(), v.integer()),
      PlayerSeasonID: v.pipe(v.number(), v.integer()),
      PointsGained: v.nullable(v.number()),
      PointsLost: v.nullable(v.number()),
      Season: v.pipe(v.number(), v.integer()),
      TotalPoints: v.nullable(v.number()),
      WorldGolfRank: v.nullable(v.pipe(v.number(), v.integer())),
      WorldGolfRankLastWeek: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'PlayerSeason' }),
)

export type PlayerSeason = v.InferOutput<typeof PlayerSeasonSchema>

export const PlayerTournamentProjectionSchema = v.pipe(
  v.partial(
    v.object({
      Birdies: v.nullable(v.number()),
      BogeyFreeRounds: v.nullable(v.number()),
      Bogeys: v.nullable(v.number()),
      BounceBackCount: v.nullable(v.number()),
      ConsecutiveBirdieOrBetterCount: v.nullable(v.number()),
      Country: v.nullable(v.string()),
      DoubleBogeys: v.nullable(v.number()),
      DoubleEagles: v.nullable(v.number()),
      DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
      Eagles: v.nullable(v.number()),
      Earnings: v.nullable(v.number()),
      FanDuelSalary: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyDraftSalary: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsFantasyDraft: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      FedExPoints: v.nullable(v.pipe(v.number(), v.integer())),
      HoleInOnes: v.nullable(v.number()),
      IsAlternate: v.nullable(v.boolean()),
      IsWithdrawn: v.boolean(),
      MadeCut: v.nullable(v.number()),
      MadeCutDidNotFinish: v.nullable(v.boolean()),
      Name: v.nullable(v.string()),
      OddsToWin: v.nullable(v.number()),
      OddsToWinDescription: v.nullable(v.string()),
      Pars: v.nullable(v.number()),
      PlayerID: v.pipe(v.number(), v.integer()),
      PlayerTournamentID: v.pipe(v.number(), v.integer()),
      Rank: v.nullable(v.pipe(v.number(), v.integer())),
      Rounds: v.array(PlayerRoundSchema),
      RoundsUnderSeventy: v.nullable(v.number()),
      RoundsWithFiveOrMoreBirdiesOrBetter: v.nullable(v.number()),
      StreaksOfFiveBirdiesOrBetter: v.nullable(v.number()),
      StreaksOfFourBirdiesOrBetter: v.nullable(v.number()),
      StreaksOfSixBirdiesOrBetter: v.nullable(v.number()),
      StreaksOfThreeBirdiesOrBetter: v.nullable(v.number()),
      TeeTime: v.nullable(v.string()),
      TotalScore: v.nullable(v.number()),
      TotalStrokes: v.nullable(v.number()),
      TotalThrough: v.nullable(v.pipe(v.number(), v.integer())),
      TournamentID: v.pipe(v.number(), v.integer()),
      TournamentStatus: v.nullable(v.string()),
      TripleBogeys: v.nullable(v.number()),
      Win: v.nullable(v.number()),
      WorseThanDoubleBogey: v.nullable(v.number()),
      WorseThanTripleBogey: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'PlayerTournamentProjection' }),
)

export type PlayerTournamentProjection = v.InferOutput<typeof PlayerTournamentProjectionSchema>

export const SeasonSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.nullable(v.string()),
      EndDate: v.nullable(v.string()),
      SeasonID: v.pipe(v.number(), v.integer()),
      StartDate: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Season' }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

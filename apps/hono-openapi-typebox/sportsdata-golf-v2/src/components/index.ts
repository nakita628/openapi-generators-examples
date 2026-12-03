import { Type, type Static } from 'typebox'

export const DfsSlatePlayerSchema = Type.Object(
  {
    OperatorPlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorPlayerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorRosterSlots: Type.Optional(Type.Array(Type.Union([Type.String(), Type.Null()]))),
    OperatorSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OperatorSlatePlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerTournamentProjectionID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RemovedByOperator: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SlateID: Type.Optional(Type.Integer()),
    SlatePlayerID: Type.Optional(Type.Integer()),
    SlateTournamentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'DfsSlatePlayer' },
)

export type DfsSlatePlayer = Static<typeof DfsSlatePlayerSchema>

export const RoundSchema = Type.Object(
  {
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RoundID: Type.Optional(Type.Integer()),
    TournamentID: Type.Optional(Type.Integer()),
  },
  { ref: 'Round' },
)

export type Round = Static<typeof RoundSchema>

export const TournamentSchema = Type.Object(
  {
    Canceled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    City: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Covered: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsInProgress: Type.Optional(Type.Boolean()),
    IsOver: Type.Optional(Type.Boolean()),
    Location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Par: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Purse: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Rounds: Type.Optional(Type.Array(RoundSchema)),
    SportRadarTournamentID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    StartDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    State: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TimeZone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TournamentID: Type.Optional(Type.Integer()),
    Venue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Yards: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ZipCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Tournament' },
)

export type Tournament = Static<typeof TournamentSchema>

export const DfsSlateTournamentSchema = Type.Object(
  {
    OperatorTournamentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RemovedByOperator: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SlateID: Type.Optional(Type.Integer()),
    SlateTournamentID: Type.Optional(Type.Integer()),
    Tournament: Type.Optional(TournamentSchema),
    TournamentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'DfsSlateTournament' },
)

export type DfsSlateTournament = Static<typeof DfsSlateTournamentSchema>

export const DfsSlateSchema = Type.Object(
  {
    DfsSlatePlayers: Type.Optional(Type.Array(DfsSlatePlayerSchema)),
    DfsSlateTournaments: Type.Optional(Type.Array(DfsSlateTournamentSchema)),
    IsMultiDaySlate: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    NumberOfTournaments: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Operator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorDay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorGameType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorSlateID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OperatorStartTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RemovedByOperator: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SlateID: Type.Optional(Type.Integer()),
    SlateRosterSlots: Type.Optional(Type.Array(Type.Union([Type.String(), Type.Null()]))),
  },
  { ref: 'DfsSlate' },
)

export type DfsSlate = Static<typeof DfsSlateSchema>

export const InjurySchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    BodyPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ExpectedReturn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryID: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Injury' },
)

export type Injury = Static<typeof InjurySchema>

export const PlayerHoleSchema = Type.Object(
  {
    Birdie: Type.Optional(Type.Boolean()),
    Bogey: Type.Optional(Type.Boolean()),
    DoubleBogey: Type.Optional(Type.Boolean()),
    DoubleEagle: Type.Optional(Type.Boolean()),
    Eagle: Type.Optional(Type.Boolean()),
    HoleInOne: Type.Optional(Type.Boolean()),
    IsPar: Type.Optional(Type.Boolean()),
    Number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Par: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerRoundID: Type.Optional(Type.Integer()),
    Score: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ToPar: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    WorseThanDoubleBogey: Type.Optional(Type.Boolean()),
  },
  { ref: 'PlayerHole' },
)

export type PlayerHole = Static<typeof PlayerHoleSchema>

export const PlayerRoundSchema = Type.Object(
  {
    BackNineStart: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Birdies: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    BogeyFree: Type.Optional(Type.Boolean()),
    Bogeys: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    BounceBackCount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ConsecutiveBirdieOrBetterCount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DoubleBogeys: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DoubleEagles: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Eagles: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HoleInOnes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Holes: Type.Optional(Type.Array(PlayerHoleSchema)),
    IncludesFiveOrMoreBirdiesOrBetter: Type.Optional(Type.Boolean()),
    IncludesStreakOfFiveBirdiesOrBetter: Type.Optional(Type.Boolean()),
    IncludesStreakOfFourBirdiesOrBetter: Type.Optional(Type.Boolean()),
    IncludesStreakOfSixBirdiesOrBetter: Type.Optional(Type.Boolean()),
    IncludesStreakOfThreeBirdiesOrBetter: Type.Optional(Type.Boolean()),
    LongestBirdieOrBetterStreak: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Par: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Pars: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerRoundID: Type.Optional(Type.Integer()),
    PlayerTournamentID: Type.Optional(Type.Integer()),
    Score: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeeTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TripleBogeys: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    WorseThanDoubleBogey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    WorseThanTripleBogey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PlayerRound' },
)

export type PlayerRound = Static<typeof PlayerRoundSchema>

export const PlayerTournamentSchema = Type.Object(
  {
    Birdies: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BogeyFreeRounds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Bogeys: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BounceBackCount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ConsecutiveBirdieOrBetterCount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DoubleBogeys: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DoubleEagles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DraftKingsSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Eagles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Earnings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FanDuelSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyDraftSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFantasyDraft: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FedExPoints: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HoleInOnes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    IsAlternate: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    IsWithdrawn: Type.Optional(Type.Boolean()),
    MadeCut: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MadeCutDidNotFinish: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OddsToWin: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OddsToWinDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Pars: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    PlayerTournamentID: Type.Optional(Type.Integer()),
    Rank: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Rounds: Type.Optional(Type.Array(PlayerRoundSchema)),
    RoundsUnderSeventy: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RoundsWithFiveOrMoreBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StreaksOfFiveBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StreaksOfFourBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StreaksOfSixBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StreaksOfThreeBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TeeTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TotalScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalStrokes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalThrough: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TournamentID: Type.Optional(Type.Integer()),
    TournamentStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TripleBogeys: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Win: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    WorseThanDoubleBogey: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    WorseThanTripleBogey: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'PlayerTournament' },
)

export type PlayerTournament = Static<typeof PlayerTournamentSchema>

export const LeaderboardSchema = Type.Object(
  {
    Players: Type.Optional(Type.Array(PlayerTournamentSchema)),
    Tournament: Type.Optional(TournamentSchema),
  },
  { ref: 'Leaderboard' },
)

export type Leaderboard = Static<typeof LeaderboardSchema>

export const NewsSchema = Type.Object(
  {
    Author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Categories: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NewsID: Type.Optional(Type.Integer()),
    OriginalSource: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OriginalSourceUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TermsOfUse: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'News' },
)

export type News = Static<typeof NewsSchema>

export const PlayerSchema = Type.Object(
  {
    BirthCity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthState: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    College: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FanDuelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FanDuelPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyAlarmPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyDraftName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FantasyDraftPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PgaDebut: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PgaTourPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PhotoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    RotoWirePlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RotoworldPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SportRadarPlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Swings: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    YahooPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Player' },
)

export type Player = Static<typeof PlayerSchema>

export const PlayerSeasonSchema = Type.Object(
  {
    AveragePoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Events: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    PlayerSeasonID: Type.Optional(Type.Integer()),
    PointsGained: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PointsLost: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    TotalPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    WorldGolfRank: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    WorldGolfRankLastWeek: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PlayerSeason' },
)

export type PlayerSeason = Static<typeof PlayerSeasonSchema>

export const PlayerTournamentProjectionSchema = Type.Object(
  {
    Birdies: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BogeyFreeRounds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Bogeys: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BounceBackCount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ConsecutiveBirdieOrBetterCount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DoubleBogeys: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DoubleEagles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DraftKingsSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Eagles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Earnings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FanDuelSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyDraftSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFantasyDraft: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FedExPoints: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HoleInOnes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    IsAlternate: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    IsWithdrawn: Type.Optional(Type.Boolean()),
    MadeCut: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MadeCutDidNotFinish: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OddsToWin: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OddsToWinDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Pars: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    PlayerTournamentID: Type.Optional(Type.Integer()),
    Rank: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Rounds: Type.Optional(Type.Array(PlayerRoundSchema)),
    RoundsUnderSeventy: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RoundsWithFiveOrMoreBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StreaksOfFiveBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StreaksOfFourBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StreaksOfSixBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StreaksOfThreeBirdiesOrBetter: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TeeTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TotalScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalStrokes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalThrough: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TournamentID: Type.Optional(Type.Integer()),
    TournamentStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TripleBogeys: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Win: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    WorseThanDoubleBogey: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    WorseThanTripleBogey: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'PlayerTournamentProjection' },
)

export type PlayerTournamentProjection = Static<typeof PlayerTournamentProjectionSchema>

export const SeasonSchema = Type.Object(
  {
    Description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SeasonID: Type.Optional(Type.Integer()),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Season' },
)

export type Season = Static<typeof SeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

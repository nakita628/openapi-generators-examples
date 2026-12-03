import { Type, type Static } from 'typebox'

export const StadiumSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    Address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Capacity: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    City: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GeoLat: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GeoLong: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    StadiumID: Type.Optional(Type.Integer()),
    State: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Stadium' },
)

export type Stadium = Static<typeof StadiumSchema>

export const TeamSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    ApRank: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Conference: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ConferenceID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ConferenceLosses: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ConferenceWins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Integer()),
    Key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Losses: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    School: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ShortDisplayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Stadium: Type.Optional(StadiumSchema),
    TeamID: Type.Optional(Type.Integer()),
    TeamLogoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Wins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const ConferenceSchema = Type.Object(
  {
    ConferenceID: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Teams: Type.Optional(Type.Array(TeamSchema)),
  },
  { ref: 'Conference' },
)

export type Conference = Static<typeof ConferenceSchema>

export const PeriodSchema = Type.Object(
  {
    AwayScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    HomeScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Number: Type.Optional(Type.Integer()),
    PeriodID: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Period' },
)

export type Period = Static<typeof PeriodSchema>

export const GameSchema = Type.Object(
  {
    Attendance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayPointSpreadPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamPreviousGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamPreviousGlobalGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamSeed: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    BottomTeamPreviousGameId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Bracket: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Channel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTimeUTC: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameEndDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    GlobalAwayTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalGameID: Type.Optional(Type.Integer()),
    GlobalHomeTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomePointSpreadPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamPreviousGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamPreviousGlobalGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamSeed: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsClosed: Type.Optional(Type.Boolean()),
    NeutralVenue: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    OverPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OverUnder: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Period: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Periods: Type.Optional(Type.Array(PeriodSchema)),
    PointSpread: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Round: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    Stadium: Type.Optional(StadiumSchema),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TopTeamPreviousGameId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TournamentDisplayOrder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TournamentDisplayOrderForHomeTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TournamentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    UnderPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const PlayerSchema = Type.Object(
  {
    BirthCity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthState: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Class: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FantasyAlarmPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HighSchool: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryBodyPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Jersey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RotoWirePlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RotoworldPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SportRadarPlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Player' },
)

export type Player = Static<typeof PlayerSchema>

export const SeasonSchema = Type.Object(
  {
    ApiSeason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    EndYear: Type.Optional(Type.Integer()),
    PostSeasonStartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RegularSeasonStartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    StartYear: Type.Optional(Type.Integer()),
  },
  { ref: 'Season' },
)

export type Season = Static<typeof SeasonSchema>

export const TeamGameSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AssistsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlockedShots: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    BlocksPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ConferenceLosses: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ConferenceWins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DefensiveRebounds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DefensiveReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    EffectiveFieldGoalsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FieldGoalsAttempted: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FieldGoalsMade: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FieldGoalsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FreeThrowsAttempted: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FreeThrowsMade: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FreeThrowsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalOpponentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeOrAway: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsGameOver: Type.Optional(Type.Boolean()),
    Losses: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Minutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OffensiveRebounds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OffensiveReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Opponent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpponentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PersonalFouls: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerEfficiencyRating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Points: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Possessions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Rebounds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SeasonType: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StatID: Type.Optional(Type.Integer()),
    Steals: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StealsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ThreePointersAttempted: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ThreePointersMade: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ThreePointersPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueShootingAttempts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueShootingPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TurnOversPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Turnovers: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TwoPointersAttempted: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TwoPointersMade: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TwoPointersPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsageRatePercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Wins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'TeamGame' },
)

export type TeamGame = Static<typeof TeamGameSchema>

export const TeamSeasonSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AssistsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlockedShots: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    BlocksPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ConferenceLosses: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ConferenceWins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DefensiveRebounds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DefensiveReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    EffectiveFieldGoalsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FieldGoalsAttempted: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FieldGoalsMade: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FieldGoalsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FreeThrowsAttempted: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FreeThrowsMade: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FreeThrowsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Losses: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Minutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OffensiveRebounds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OffensiveReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PersonalFouls: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerEfficiencyRating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Points: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Possessions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Rebounds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SeasonType: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StatID: Type.Optional(Type.Integer()),
    Steals: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StealsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ThreePointersAttempted: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ThreePointersMade: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ThreePointersPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueShootingAttempts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueShootingPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TurnOversPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Turnovers: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TwoPointersAttempted: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TwoPointersMade: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TwoPointersPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsageRatePercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Wins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'TeamSeason' },
)

export type TeamSeason = Static<typeof TeamSeasonSchema>

export const TournamentSchema = Type.Object(
  {
    Games: Type.Optional(Type.Array(GameSchema)),
    LeftBottomBracketConference: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LeftTopBracketConference: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RightBottomBracketConference: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RightTopBracketConference: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    TournamentID: Type.Optional(Type.Integer()),
  },
  { ref: 'Tournament' },
)

export type Tournament = Static<typeof TournamentSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

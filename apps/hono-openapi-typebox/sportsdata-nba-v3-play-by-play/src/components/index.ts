import { Type, type Static } from 'typebox'

export const QuarterSchema = Type.Object(
  {
    AwayScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    HomeScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Number: Type.Optional(Type.Integer()),
    QuarterID: Type.Optional(Type.Integer()),
  },
  { ref: 'Quarter' },
)

export type Quarter = Static<typeof QuarterSchema>

export const SeriesSchema = Type.Object(
  {
    AwayTeamWins: Type.Optional(Type.Integer()),
    GameNumber: Type.Optional(Type.Integer()),
    HomeTeamWins: Type.Optional(Type.Integer()),
    MaxLength: Type.Optional(Type.Integer()),
  },
  { ref: 'Series' },
)

export type Series = Static<typeof SeriesSchema>

export const GameSchema = Type.Object(
  {
    AlternateID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Attendance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamID: Type.Optional(Type.Integer()),
    AwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Channel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CrewChiefID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTimeUTC: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameEndDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    GlobalAwayTeamID: Type.Optional(Type.Integer()),
    GlobalGameID: Type.Optional(Type.Integer()),
    GlobalHomeTeamID: Type.Optional(Type.Integer()),
    HomeRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamID: Type.Optional(Type.Integer()),
    HomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsClosed: Type.Optional(Type.Boolean()),
    LastPlay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NeutralVenue: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    OverPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OverUnder: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PointSpread: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PointSpreadAwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PointSpreadHomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Quarter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Quarters: Type.Optional(Type.Array(QuarterSchema)),
    RefereeID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    SeriesInfo: Type.Optional(SeriesSchema),
    StadiumID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    UmpireID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    UnderPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const PlaySchema = Type.Object(
  {
    AssistedByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    BaselineOffsetPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlockedByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Coordinates: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Created: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FastBreak: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    HomePlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Opponent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpponentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayID: Type.Optional(Type.Integer()),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Points: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PotentialPoints: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    QuarterID: Type.Optional(Type.Integer()),
    QuarterName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ReceivingPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ReceivingTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ReceivingTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Sequence: Type.Optional(Type.Integer()),
    ShotMade: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SideOfBasket: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SidelineOffsetPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StolenByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SubstituteInPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SubstituteOutPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Play' },
)

export type Play = Static<typeof PlaySchema>

export const PlayByPlaySchema = Type.Object(
  {
    Game: Type.Optional(GameSchema),
    Plays: Type.Optional(Type.Array(PlaySchema)),
    Quarters: Type.Optional(Type.Array(QuarterSchema)),
  },
  { ref: 'PlayByPlay' },
)

export type PlayByPlay = Static<typeof PlayByPlaySchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

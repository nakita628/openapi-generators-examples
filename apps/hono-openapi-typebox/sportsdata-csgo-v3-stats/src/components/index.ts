import { Type, type Static } from 'typebox'

export const AreaSchema = Type.Object(
  {
    AreaId: Type.Optional(Type.Integer()),
    CountryCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Area' },
)

export type Area = Static<typeof AreaSchema>

export const GameSchema = Type.Object(
  {
    BestOf: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DrawMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameId: Type.Optional(Type.Integer()),
    Group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsClosed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    PointSpread: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RoundId: Type.Optional(Type.Integer()),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamAId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamAKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamAMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamAName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamAPointSpreadPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamAScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamBId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamBKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamBMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamBName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamBPointSpreadPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamBScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UpdatedUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    VenueId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    VenueType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Week: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Winner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const LeaderboardSchema = Type.Object(
  {
    Aces: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    AverageDamagePerRound: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Clutch1v2s: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Clutch1v3s: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Clutch1v4s: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Clutch1v5s: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Deaths: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    EntryKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GameId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Headshots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    IsClosed: Type.Optional(Type.Boolean()),
    Kast: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Kills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Maps: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MatchName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Opponent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpponentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    QuadKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Rating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UpdatedUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Leaderboard' },
)

export type Leaderboard = Static<typeof LeaderboardSchema>

export const MapSchema = Type.Object(
  {
    CurrentRound: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Leaderboards: Type.Optional(Type.Array(LeaderboardSchema)),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamAScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamBScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Map' },
)

export type Map = Static<typeof MapSchema>

export const BoxScoreSchema = Type.Object(
  { Game: Type.Optional(GameSchema), Maps: Type.Optional(Type.Array(MapSchema)) },
  { ref: 'BoxScore' },
)

export type BoxScore = Static<typeof BoxScoreSchema>

export const RoundSchema = Type.Object(
  {
    CurrentRound: Type.Optional(Type.Boolean()),
    CurrentWeek: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RoundId: Type.Optional(Type.Integer()),
    Season: Type.Optional(Type.Integer()),
    SeasonId: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Round' },
)

export type Round = Static<typeof RoundSchema>

export const SeasonSchema = Type.Object(
  {
    CompetitionId: Type.Optional(Type.Integer()),
    CompetitionName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CurrentSeason: Type.Optional(Type.Boolean()),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Rounds: Type.Optional(Type.Array(RoundSchema)),
    Season: Type.Optional(Type.Integer()),
    SeasonId: Type.Optional(Type.Integer()),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Season' },
)

export type Season = Static<typeof SeasonSchema>

export const CompetitionSchema = Type.Object(
  {
    AreaId: Type.Optional(Type.Integer()),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CompetitionId: Type.Optional(Type.Integer()),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerStatsCoverage: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Seasons: Type.Optional(Type.Array(SeasonSchema)),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Competition' },
)

export type Competition = Static<typeof CompetitionSchema>

export const PlayerSchema = Type.Object(
  {
    BirthCity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthCountry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CommonName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MatchName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nationality: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerId: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Player' },
)

export type Player = Static<typeof PlayerSchema>

export const TeamDetailSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    AreaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Facebook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Founded: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Instagram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Players: Type.Optional(Type.Array(PlayerSchema)),
    PrimaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    QuaternaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SecondaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    TertiaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Twitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YouTube: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TeamDetail' },
)

export type TeamDetail = Static<typeof TeamDetailSchema>

export const CompetitionDetailSchema = Type.Object(
  {
    AreaId: Type.Optional(Type.Integer()),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CompetitionId: Type.Optional(Type.Integer()),
    CurrentSeason: Type.Optional(SeasonSchema),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Games: Type.Optional(Type.Array(GameSchema)),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerStatsCoverage: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Seasons: Type.Optional(Type.Array(SeasonSchema)),
    Teams: Type.Optional(Type.Array(TeamDetailSchema)),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CompetitionDetail' },
)

export type CompetitionDetail = Static<typeof CompetitionDetailSchema>

export const MembershipSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MembershipId: Type.Optional(Type.Integer()),
    PlayerId: Type.Optional(Type.Integer()),
    PlayerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamArea: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    TeamName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Membership' },
)

export type Membership = Static<typeof MembershipSchema>

export const TeamSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    AreaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Facebook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Founded: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Instagram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PrimaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    QuaternaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SecondaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    TertiaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Twitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YouTube: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const SeasonTeamSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SeasonId: Type.Optional(Type.Integer()),
    SeasonTeamId: Type.Optional(Type.Integer()),
    Team: Type.Optional(TeamSchema),
    TeamId: Type.Optional(Type.Integer()),
    TeamName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SeasonTeam' },
)

export type SeasonTeam = Static<typeof SeasonTeamSchema>

export const StandingSchema = Type.Object(
  {
    Games: Type.Optional(Type.Integer()),
    Group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Losses: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Order: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Points: Type.Optional(Type.Integer()),
    RoundId: Type.Optional(Type.Integer()),
    ScoreAgainst: Type.Optional(Type.Integer()),
    ScoreDifference: Type.Optional(Type.Integer()),
    ScoreFor: Type.Optional(Type.Integer()),
    StandingId: Type.Optional(Type.Integer()),
    TeamId: Type.Optional(Type.Integer()),
    Wins: Type.Optional(Type.Integer()),
  },
  { ref: 'Standing' },
)

export type Standing = Static<typeof StandingSchema>

export const VenueSchema = Type.Object(
  {
    Address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Capacity: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    City: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GeoLat: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GeoLong: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Open: Type.Optional(Type.Boolean()),
    Opened: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    VenueId: Type.Optional(Type.Integer()),
    Zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Venue' },
)

export type Venue = Static<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

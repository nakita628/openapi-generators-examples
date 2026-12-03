import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AreaSchema = v.partial(
  v.object({
    AreaId: v.pipe(v.number(), v.integer()),
    CountryCode: v.nullable(v.string()),
    Name: v.nullable(v.string()),
  }),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const GameSchema = v.partial(
  v.object({
    BestOf: v.nullable(v.string()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DrawMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    GameId: v.pipe(v.number(), v.integer()),
    Group: v.nullable(v.string()),
    IsClosed: v.nullable(v.boolean()),
    PointSpread: v.nullable(v.number()),
    RoundId: v.pipe(v.number(), v.integer()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    Status: v.nullable(v.string()),
    TeamAId: v.nullable(v.pipe(v.number(), v.integer())),
    TeamAKey: v.nullable(v.string()),
    TeamAMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    TeamAName: v.nullable(v.string()),
    TeamAPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    TeamAScore: v.nullable(v.pipe(v.number(), v.integer())),
    TeamBId: v.nullable(v.pipe(v.number(), v.integer())),
    TeamBKey: v.nullable(v.string()),
    TeamBMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    TeamBName: v.nullable(v.string()),
    TeamBPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    TeamBScore: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
    UpdatedUtc: v.nullable(v.string()),
    VenueId: v.nullable(v.pipe(v.number(), v.integer())),
    VenueType: v.nullable(v.string()),
    Week: v.nullable(v.pipe(v.number(), v.integer())),
    Winner: v.nullable(v.string()),
  }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const LeaderboardSchema = v.partial(
  v.object({
    Aces: v.nullable(v.number()),
    Assists: v.nullable(v.number()),
    AverageDamagePerRound: v.nullable(v.number()),
    Clutch1v2s: v.nullable(v.number()),
    Clutch1v3s: v.nullable(v.number()),
    Clutch1v4s: v.nullable(v.number()),
    Clutch1v5s: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    Deaths: v.nullable(v.number()),
    EntryKills: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    GameId: v.nullable(v.pipe(v.number(), v.integer())),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    Headshots: v.nullable(v.number()),
    IsClosed: v.boolean(),
    Kast: v.nullable(v.number()),
    Kills: v.nullable(v.number()),
    Maps: v.nullable(v.number()),
    MatchName: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    Opponent: v.nullable(v.string()),
    OpponentId: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerId: v.nullable(v.pipe(v.number(), v.integer())),
    QuadKills: v.nullable(v.number()),
    Rating: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamId: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
    UpdatedUtc: v.nullable(v.string()),
  }),
)

export type Leaderboard = v.InferOutput<typeof LeaderboardSchema>

export const MapSchema = v.partial(
  v.object({
    CurrentRound: v.nullable(v.pipe(v.number(), v.integer())),
    Leaderboards: v.array(LeaderboardSchema),
    Name: v.nullable(v.string()),
    Number: v.nullable(v.pipe(v.number(), v.integer())),
    Status: v.nullable(v.string()),
    TeamAScore: v.nullable(v.pipe(v.number(), v.integer())),
    TeamBScore: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Map = v.InferOutput<typeof MapSchema>

export const BoxScoreSchema = v.partial(v.object({ Game: GameSchema, Maps: v.array(MapSchema) }))

export type BoxScore = v.InferOutput<typeof BoxScoreSchema>

export const RoundSchema = v.partial(
  v.object({
    CurrentRound: v.boolean(),
    CurrentWeek: v.nullable(v.pipe(v.number(), v.integer())),
    EndDate: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    RoundId: v.pipe(v.number(), v.integer()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonId: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    StartDate: v.nullable(v.string()),
    Type: v.nullable(v.string()),
  }),
)

export type Round = v.InferOutput<typeof RoundSchema>

export const SeasonSchema = v.partial(
  v.object({
    CompetitionId: v.pipe(v.number(), v.integer()),
    CompetitionName: v.nullable(v.string()),
    CurrentSeason: v.boolean(),
    EndDate: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    Rounds: v.array(RoundSchema),
    Season: v.pipe(v.number(), v.integer()),
    SeasonId: v.pipe(v.number(), v.integer()),
    StartDate: v.nullable(v.string()),
  }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const CompetitionSchema = v.partial(
  v.object({
    AreaId: v.pipe(v.number(), v.integer()),
    AreaName: v.nullable(v.string()),
    CompetitionId: v.pipe(v.number(), v.integer()),
    Format: v.nullable(v.string()),
    Gender: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    PlayerStatsCoverage: v.nullable(v.boolean()),
    Seasons: v.array(SeasonSchema),
    Type: v.nullable(v.string()),
  }),
)

export type Competition = v.InferOutput<typeof CompetitionSchema>

export const PlayerSchema = v.partial(
  v.object({
    BirthCity: v.nullable(v.string()),
    BirthCountry: v.nullable(v.string()),
    BirthDate: v.nullable(v.string()),
    CommonName: v.nullable(v.string()),
    FirstName: v.nullable(v.string()),
    Gender: v.nullable(v.string()),
    LastName: v.nullable(v.string()),
    MatchName: v.nullable(v.string()),
    Nationality: v.nullable(v.string()),
    PlayerId: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
  }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const TeamDetailSchema = v.partial(
  v.object({
    Active: v.boolean(),
    AreaId: v.nullable(v.pipe(v.number(), v.integer())),
    AreaName: v.nullable(v.string()),
    Email: v.nullable(v.string()),
    Facebook: v.nullable(v.string()),
    Founded: v.nullable(v.pipe(v.number(), v.integer())),
    Gender: v.nullable(v.string()),
    Instagram: v.nullable(v.string()),
    Key: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    Players: v.array(PlayerSchema),
    PrimaryColor: v.nullable(v.string()),
    QuaternaryColor: v.nullable(v.string()),
    SecondaryColor: v.nullable(v.string()),
    ShortName: v.nullable(v.string()),
    TeamId: v.pipe(v.number(), v.integer()),
    TertiaryColor: v.nullable(v.string()),
    Twitter: v.nullable(v.string()),
    Type: v.nullable(v.string()),
    Website: v.nullable(v.string()),
    YouTube: v.nullable(v.string()),
  }),
)

export type TeamDetail = v.InferOutput<typeof TeamDetailSchema>

export const CompetitionDetailSchema = v.partial(
  v.object({
    AreaId: v.pipe(v.number(), v.integer()),
    AreaName: v.nullable(v.string()),
    CompetitionId: v.pipe(v.number(), v.integer()),
    CurrentSeason: SeasonSchema,
    Format: v.nullable(v.string()),
    Games: v.array(GameSchema),
    Gender: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    PlayerStatsCoverage: v.nullable(v.boolean()),
    Seasons: v.array(SeasonSchema),
    Teams: v.array(TeamDetailSchema),
    Type: v.nullable(v.string()),
  }),
)

export type CompetitionDetail = v.InferOutput<typeof CompetitionDetailSchema>

export const MembershipSchema = v.partial(
  v.object({
    Active: v.boolean(),
    EndDate: v.nullable(v.string()),
    MembershipId: v.pipe(v.number(), v.integer()),
    PlayerId: v.pipe(v.number(), v.integer()),
    PlayerName: v.nullable(v.string()),
    StartDate: v.nullable(v.string()),
    TeamArea: v.nullable(v.string()),
    TeamId: v.pipe(v.number(), v.integer()),
    TeamName: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
  }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const TeamSchema = v.partial(
  v.object({
    Active: v.boolean(),
    AreaId: v.nullable(v.pipe(v.number(), v.integer())),
    AreaName: v.nullable(v.string()),
    Email: v.nullable(v.string()),
    Facebook: v.nullable(v.string()),
    Founded: v.nullable(v.pipe(v.number(), v.integer())),
    Gender: v.nullable(v.string()),
    Instagram: v.nullable(v.string()),
    Key: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    PrimaryColor: v.nullable(v.string()),
    QuaternaryColor: v.nullable(v.string()),
    SecondaryColor: v.nullable(v.string()),
    ShortName: v.nullable(v.string()),
    TeamId: v.pipe(v.number(), v.integer()),
    TertiaryColor: v.nullable(v.string()),
    Twitter: v.nullable(v.string()),
    Type: v.nullable(v.string()),
    Website: v.nullable(v.string()),
    YouTube: v.nullable(v.string()),
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const SeasonTeamSchema = v.partial(
  v.object({
    Active: v.boolean(),
    Gender: v.nullable(v.string()),
    SeasonId: v.pipe(v.number(), v.integer()),
    SeasonTeamId: v.pipe(v.number(), v.integer()),
    Team: TeamSchema,
    TeamId: v.pipe(v.number(), v.integer()),
    TeamName: v.nullable(v.string()),
    Type: v.nullable(v.string()),
  }),
)

export type SeasonTeam = v.InferOutput<typeof SeasonTeamSchema>

export const StandingSchema = v.partial(
  v.object({
    Games: v.pipe(v.number(), v.integer()),
    Group: v.nullable(v.string()),
    Losses: v.pipe(v.number(), v.integer()),
    Name: v.nullable(v.string()),
    Order: v.nullable(v.pipe(v.number(), v.integer())),
    Points: v.pipe(v.number(), v.integer()),
    RoundId: v.pipe(v.number(), v.integer()),
    ScoreAgainst: v.pipe(v.number(), v.integer()),
    ScoreDifference: v.pipe(v.number(), v.integer()),
    ScoreFor: v.pipe(v.number(), v.integer()),
    StandingId: v.pipe(v.number(), v.integer()),
    TeamId: v.pipe(v.number(), v.integer()),
    Wins: v.pipe(v.number(), v.integer()),
  }),
)

export type Standing = v.InferOutput<typeof StandingSchema>

export const VenueSchema = v.partial(
  v.object({
    Address: v.nullable(v.string()),
    Capacity: v.nullable(v.pipe(v.number(), v.integer())),
    City: v.nullable(v.string()),
    Country: v.nullable(v.string()),
    GeoLat: v.nullable(v.number()),
    GeoLong: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    Nickname1: v.nullable(v.string()),
    Nickname2: v.nullable(v.string()),
    Open: v.boolean(),
    Opened: v.nullable(v.pipe(v.number(), v.integer())),
    VenueId: v.pipe(v.number(), v.integer()),
    Zip: v.nullable(v.string()),
  }),
)

export type Venue = v.InferOutput<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatActiveMembershipsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(MembershipSchema),
})

export const getFormatAreasHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(AreaSchema),
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), gameid: v.string() }),
  response: v.array(BoxScoreSchema),
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
  response: v.array(BoxScoreSchema),
})

export const getFormatCompetitionDetailsCompetitionidHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['xml', 'json']), 'xml'),
    competitionid: v.string(),
  }),
  response: CompetitionDetailSchema,
})

export const getFormatCompetitionsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(CompetitionSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatHistoricalMembershipsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(MembershipSchema),
})

export const getFormatHistoricalMembershipsByTeamTeamidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }),
  response: v.array(MembershipSchema),
})

export const getFormatMembershipsByTeamTeamidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }),
  response: v.array(MembershipSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
  response: PlayerSchema,
})

export const getFormatPlayersHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(PlayerSchema),
})

export const getFormatPlayersByTeamTeamidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }),
  response: v.array(PlayerSchema),
})

export const getFormatScheduleRoundidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatSeasonTeamsSeasonidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), seasonid: v.string() }),
  response: v.array(SeasonTeamSchema),
})

export const getFormatStandingsRoundidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
  response: v.array(StandingSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(TeamSchema),
})

export const getFormatVenuesHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(VenueSchema),
})

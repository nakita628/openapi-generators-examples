import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TeamSchema = v.partial(
  v.object({
    Active: v.boolean(),
    ApRank: v.nullable(v.pipe(v.number(), v.integer())),
    CoachesRank: v.nullable(v.pipe(v.number(), v.integer())),
    Conference: v.nullable(v.string()),
    ConferenceID: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceLosses: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceWins: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.pipe(v.number(), v.integer()),
    Key: v.nullable(v.string()),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    PlayoffRank: v.nullable(v.pipe(v.number(), v.integer())),
    RankSeason: v.nullable(v.pipe(v.number(), v.integer())),
    RankSeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    RankWeek: v.nullable(v.pipe(v.number(), v.integer())),
    School: v.nullable(v.string()),
    ShortDisplayName: v.nullable(v.string()),
    StadiumID: v.pipe(v.number(), v.integer()),
    TeamID: v.pipe(v.number(), v.integer()),
    TeamLogoUrl: v.nullable(v.string()),
    Wins: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const ConferenceSchema = v.partial(
  v.object({
    ConferenceID: v.pipe(v.number(), v.integer()),
    ConferenceName: v.nullable(v.string()),
    DivisionName: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    Teams: v.array(TeamSchema),
  }),
)

export type Conference = v.InferOutput<typeof ConferenceSchema>

export const PeriodSchema = v.partial(
  v.object({
    AwayScore: v.nullable(v.pipe(v.number(), v.integer())),
    GameID: v.pipe(v.number(), v.integer()),
    HomeScore: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    Number: v.pipe(v.number(), v.integer()),
    PeriodID: v.pipe(v.number(), v.integer()),
  }),
)

export type Period = v.InferOutput<typeof PeriodSchema>

export const StadiumSchema = v.partial(
  v.object({
    Active: v.boolean(),
    City: v.nullable(v.string()),
    Dome: v.boolean(),
    GeoLat: v.nullable(v.number()),
    GeoLong: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    StadiumID: v.pipe(v.number(), v.integer()),
    State: v.nullable(v.string()),
  }),
)

export type Stadium = v.InferOutput<typeof StadiumSchema>

export const GameSchema = v.partial(
  v.object({
    Attendance: v.nullable(v.pipe(v.number(), v.integer())),
    AwayPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    AwayRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeam: v.nullable(v.string()),
    AwayTeamID: v.pipe(v.number(), v.integer()),
    AwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamName: v.nullable(v.string()),
    AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    Channel: v.nullable(v.string()),
    Created: v.nullable(v.string()),
    DateTime: v.nullable(v.string()),
    DateTimeUTC: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    Distance: v.nullable(v.pipe(v.number(), v.integer())),
    Down: v.nullable(v.pipe(v.number(), v.integer())),
    GameEndDateTime: v.nullable(v.string()),
    GameID: v.pipe(v.number(), v.integer()),
    GlobalAwayTeamID: v.pipe(v.number(), v.integer()),
    GlobalGameID: v.pipe(v.number(), v.integer()),
    GlobalHomeTeamID: v.pipe(v.number(), v.integer()),
    HomePointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    HomeRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeam: v.nullable(v.string()),
    HomeTeamID: v.pipe(v.number(), v.integer()),
    HomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamName: v.nullable(v.string()),
    HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    IsClosed: v.boolean(),
    NeutralVenue: v.nullable(v.boolean()),
    OverPayout: v.nullable(v.pipe(v.number(), v.integer())),
    OverUnder: v.nullable(v.number()),
    Period: v.nullable(v.string()),
    Periods: v.array(PeriodSchema),
    PointSpread: v.nullable(v.number()),
    Possession: v.nullable(v.string()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    Stadium: StadiumSchema,
    StadiumID: v.nullable(v.pipe(v.number(), v.integer())),
    Status: v.nullable(v.string()),
    TimeRemainingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
    TimeRemainingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    Title: v.nullable(v.string()),
    UnderPayout: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
    Week: v.nullable(v.pipe(v.number(), v.integer())),
    YardLine: v.nullable(v.pipe(v.number(), v.integer())),
    YardLineTerritory: v.nullable(v.string()),
  }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const PlayerSchema = v.partial(
  v.object({
    BirthCity: v.nullable(v.string()),
    BirthState: v.nullable(v.string()),
    Class: v.nullable(v.string()),
    Created: v.nullable(v.string()),
    FirstName: v.nullable(v.string()),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Height: v.nullable(v.pipe(v.number(), v.integer())),
    InjuryBodyPart: v.nullable(v.string()),
    InjuryNotes: v.nullable(v.string()),
    InjuryStartDate: v.nullable(v.string()),
    InjuryStatus: v.nullable(v.string()),
    Jersey: v.nullable(v.pipe(v.number(), v.integer())),
    LastName: v.nullable(v.string()),
    PlayerID: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    PositionCategory: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
    Weight: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const SeasonSchema = v.partial(
  v.object({
    ApiSeason: v.nullable(v.string()),
    ApiWeek: v.nullable(v.pipe(v.number(), v.integer())),
    Description: v.nullable(v.string()),
    EndYear: v.pipe(v.number(), v.integer()),
    Season: v.pipe(v.number(), v.integer()),
    StartYear: v.pipe(v.number(), v.integer()),
  }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const TeamGameSchema = v.partial(
  v.object({
    AssistedTackles: v.nullable(v.number()),
    Created: v.nullable(v.string()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    ExtraPointsAttempted: v.nullable(v.number()),
    ExtraPointsMade: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FieldGoalPercentage: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.number()),
    FieldGoalsLongestMade: v.nullable(v.number()),
    FieldGoalsMade: v.nullable(v.number()),
    FirstDowns: v.nullable(v.pipe(v.number(), v.integer())),
    FourthDownAttempts: v.nullable(v.pipe(v.number(), v.integer())),
    FourthDownConversions: v.nullable(v.pipe(v.number(), v.integer())),
    FumbleReturnTouchdowns: v.nullable(v.number()),
    Fumbles: v.nullable(v.number()),
    FumblesLost: v.nullable(v.number()),
    FumblesRecovered: v.nullable(v.number()),
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalOpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeOrAway: v.nullable(v.string()),
    InterceptionReturnTouchdowns: v.nullable(v.number()),
    InterceptionReturnYards: v.nullable(v.number()),
    Interceptions: v.nullable(v.number()),
    IsGameOver: v.boolean(),
    KickReturnLong: v.nullable(v.number()),
    KickReturnTouchdowns: v.nullable(v.number()),
    KickReturnYards: v.nullable(v.number()),
    KickReturnYardsPerAttempt: v.nullable(v.number()),
    KickReturns: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    Opponent: v.nullable(v.string()),
    OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentScore: v.nullable(v.pipe(v.number(), v.integer())),
    PassesDefended: v.nullable(v.number()),
    PassingAttempts: v.nullable(v.number()),
    PassingCompletionPercentage: v.nullable(v.number()),
    PassingCompletions: v.nullable(v.number()),
    PassingInterceptions: v.nullable(v.number()),
    PassingRating: v.nullable(v.number()),
    PassingTouchdowns: v.nullable(v.number()),
    PassingYards: v.nullable(v.number()),
    PassingYardsPerAttempt: v.nullable(v.number()),
    PassingYardsPerCompletion: v.nullable(v.number()),
    Penalties: v.nullable(v.pipe(v.number(), v.integer())),
    PenaltyYards: v.nullable(v.pipe(v.number(), v.integer())),
    PuntAverage: v.nullable(v.number()),
    PuntLong: v.nullable(v.number()),
    PuntReturnLong: v.nullable(v.number()),
    PuntReturnTouchdowns: v.nullable(v.number()),
    PuntReturnYards: v.nullable(v.number()),
    PuntReturnYardsPerAttempt: v.nullable(v.number()),
    PuntReturns: v.nullable(v.number()),
    PuntYards: v.nullable(v.number()),
    Punts: v.nullable(v.number()),
    QuarterbackHurries: v.nullable(v.number()),
    ReceivingLong: v.nullable(v.number()),
    ReceivingTouchdowns: v.nullable(v.number()),
    ReceivingYards: v.nullable(v.number()),
    ReceivingYardsPerReception: v.nullable(v.number()),
    Receptions: v.nullable(v.number()),
    RushingAttempts: v.nullable(v.number()),
    RushingLong: v.nullable(v.number()),
    RushingTouchdowns: v.nullable(v.number()),
    RushingYards: v.nullable(v.number()),
    RushingYardsPerAttempt: v.nullable(v.number()),
    Sacks: v.nullable(v.number()),
    Score: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    SoloTackles: v.nullable(v.number()),
    StatID: v.pipe(v.number(), v.integer()),
    TacklesForLoss: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThirdDownAttempts: v.nullable(v.pipe(v.number(), v.integer())),
    ThirdDownConversions: v.nullable(v.pipe(v.number(), v.integer())),
    TimeOfPossessionMinutes: v.nullable(v.pipe(v.number(), v.integer())),
    TimeOfPossessionSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
    Week: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type TeamGame = v.InferOutput<typeof TeamGameSchema>

export const TeamSeasonSchema = v.partial(
  v.object({
    AssistedTackles: v.nullable(v.number()),
    ConferenceLosses: v.nullable(v.pipe(v.number(), v.integer())),
    ConferencePointsAgainst: v.nullable(v.pipe(v.number(), v.integer())),
    ConferencePointsFor: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceRank: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceWins: v.nullable(v.pipe(v.number(), v.integer())),
    Created: v.nullable(v.string()),
    DivisionRank: v.nullable(v.pipe(v.number(), v.integer())),
    ExtraPointsAttempted: v.nullable(v.number()),
    ExtraPointsMade: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FieldGoalPercentage: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.number()),
    FieldGoalsLongestMade: v.nullable(v.number()),
    FieldGoalsMade: v.nullable(v.number()),
    FirstDowns: v.nullable(v.pipe(v.number(), v.integer())),
    FourthDownAttempts: v.nullable(v.pipe(v.number(), v.integer())),
    FourthDownConversions: v.nullable(v.pipe(v.number(), v.integer())),
    FumbleReturnTouchdowns: v.nullable(v.number()),
    Fumbles: v.nullable(v.number()),
    FumblesLost: v.nullable(v.number()),
    FumblesRecovered: v.nullable(v.number()),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeLosses: v.nullable(v.pipe(v.number(), v.integer())),
    HomeWins: v.nullable(v.pipe(v.number(), v.integer())),
    InterceptionReturnTouchdowns: v.nullable(v.number()),
    InterceptionReturnYards: v.nullable(v.number()),
    Interceptions: v.nullable(v.number()),
    KickReturnLong: v.nullable(v.number()),
    KickReturnTouchdowns: v.nullable(v.number()),
    KickReturnYards: v.nullable(v.number()),
    KickReturnYardsPerAttempt: v.nullable(v.number()),
    KickReturns: v.nullable(v.number()),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OpponentScore: v.nullable(v.pipe(v.number(), v.integer())),
    PassesDefended: v.nullable(v.number()),
    PassingAttempts: v.nullable(v.number()),
    PassingCompletionPercentage: v.nullable(v.number()),
    PassingCompletions: v.nullable(v.number()),
    PassingInterceptions: v.nullable(v.number()),
    PassingRating: v.nullable(v.number()),
    PassingTouchdowns: v.nullable(v.number()),
    PassingYards: v.nullable(v.number()),
    PassingYardsPerAttempt: v.nullable(v.number()),
    PassingYardsPerCompletion: v.nullable(v.number()),
    Penalties: v.nullable(v.pipe(v.number(), v.integer())),
    PenaltyYards: v.nullable(v.pipe(v.number(), v.integer())),
    PointsAgainst: v.nullable(v.pipe(v.number(), v.integer())),
    PointsFor: v.nullable(v.pipe(v.number(), v.integer())),
    PuntAverage: v.nullable(v.number()),
    PuntLong: v.nullable(v.number()),
    PuntReturnLong: v.nullable(v.number()),
    PuntReturnTouchdowns: v.nullable(v.number()),
    PuntReturnYards: v.nullable(v.number()),
    PuntReturnYardsPerAttempt: v.nullable(v.number()),
    PuntReturns: v.nullable(v.number()),
    PuntYards: v.nullable(v.number()),
    Punts: v.nullable(v.number()),
    QuarterbackHurries: v.nullable(v.number()),
    ReceivingLong: v.nullable(v.number()),
    ReceivingTouchdowns: v.nullable(v.number()),
    ReceivingYards: v.nullable(v.number()),
    ReceivingYardsPerReception: v.nullable(v.number()),
    Receptions: v.nullable(v.number()),
    RoadLosses: v.nullable(v.pipe(v.number(), v.integer())),
    RoadWins: v.nullable(v.pipe(v.number(), v.integer())),
    RushingAttempts: v.nullable(v.number()),
    RushingLong: v.nullable(v.number()),
    RushingTouchdowns: v.nullable(v.number()),
    RushingYards: v.nullable(v.number()),
    RushingYardsPerAttempt: v.nullable(v.number()),
    Sacks: v.nullable(v.number()),
    Score: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    SoloTackles: v.nullable(v.number()),
    StatID: v.pipe(v.number(), v.integer()),
    Streak: v.nullable(v.pipe(v.number(), v.integer())),
    TacklesForLoss: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThirdDownAttempts: v.nullable(v.pipe(v.number(), v.integer())),
    ThirdDownConversions: v.nullable(v.pipe(v.number(), v.integer())),
    TimeOfPossessionMinutes: v.nullable(v.pipe(v.number(), v.integer())),
    TimeOfPossessionSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
    Wins: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type TeamSeason = v.InferOutput<typeof TeamSeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAreAnyGamesInProgressHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.boolean(),
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.pipe(v.number(), v.integer()),
})

export const getFormatCurrentSeasonDetailsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: SeasonSchema,
})

export const getFormatCurrentSeasonTypeHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.nullable(v.string()),
})

export const getFormatCurrentWeekHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.nullable(v.pipe(v.number(), v.integer())),
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatGamesByWeekSeasonWeekHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    week: v.string(),
  }),
  response: v.array(GameSchema),
})

export const getFormatInjuredPlayersHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(PlayerSchema),
})

export const getFormatLeagueHierarchyHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(ConferenceSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: v.object({ format: v.picklist(['XML', 'JSON']), playerid: v.string() }),
  response: v.array(PlayerSchema),
})

export const getFormatPlayersHandler = defineHandler({
  param: v.object({ format: v.picklist(['XML', 'JSON']) }),
  response: v.array(PlayerSchema),
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: v.object({ format: v.picklist(['XML', 'JSON']), team: v.string() }),
  response: v.array(PlayerSchema),
})

export const getFormatStadiumsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(StadiumSchema),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    teamid: v.string(),
    numberofgames: v.string(),
  }),
  response: v.array(TeamGameSchema),
})

export const getFormatTeamGameStatsByWeekSeasonWeekHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    week: v.string(),
  }),
  response: v.array(TeamGameSchema),
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(TeamSeasonSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(TeamSchema),
})

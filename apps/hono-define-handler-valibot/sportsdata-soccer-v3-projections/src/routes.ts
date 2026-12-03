import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PlayoffAggregateScoreSchema = v.partial(
  v.object({
    Created: v.nullable(v.string()),
    TeamA_AggregateScore: v.pipe(v.number(), v.integer()),
    TeamA_Id: v.pipe(v.number(), v.integer()),
    TeamB_AggregateScore: v.pipe(v.number(), v.integer()),
    TeamB_Id: v.pipe(v.number(), v.integer()),
    Updated: v.nullable(v.string()),
    WinningTeamId: v.pipe(v.number(), v.integer()),
  }),
)

export type PlayoffAggregateScore = v.InferOutput<typeof PlayoffAggregateScoreSchema>

export const GameSchema = v.partial(
  v.object({
    Attendance: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamCountryCode: v.nullable(v.string()),
    AwayTeamFormation: v.nullable(v.string()),
    AwayTeamId: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamKey: v.nullable(v.string()),
    AwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamName: v.nullable(v.string()),
    AwayTeamPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamScoreExtraTime: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamScorePenalty: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamScorePeriod1: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamScorePeriod2: v.nullable(v.pipe(v.number(), v.integer())),
    Clock: v.nullable(v.pipe(v.number(), v.integer())),
    ClockDisplay: v.nullable(v.string()),
    ClockExtra: v.nullable(v.pipe(v.number(), v.integer())),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DrawMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    GameId: v.pipe(v.number(), v.integer()),
    GlobalAwayTeamId: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameId: v.pipe(v.number(), v.integer()),
    GlobalHomeTeamId: v.nullable(v.pipe(v.number(), v.integer())),
    Group: v.nullable(v.string()),
    HomeTeamCountryCode: v.nullable(v.string()),
    HomeTeamFormation: v.nullable(v.string()),
    HomeTeamId: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamKey: v.nullable(v.string()),
    HomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamName: v.nullable(v.string()),
    HomeTeamPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamScoreExtraTime: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamScorePenalty: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamScorePeriod1: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamScorePeriod2: v.nullable(v.pipe(v.number(), v.integer())),
    IsClosed: v.nullable(v.boolean()),
    OverPayout: v.nullable(v.pipe(v.number(), v.integer())),
    OverUnder: v.nullable(v.number()),
    Period: v.nullable(v.string()),
    PlayoffAggregateScore: PlayoffAggregateScoreSchema,
    PointSpread: v.nullable(v.number()),
    RoundId: v.pipe(v.number(), v.integer()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    Status: v.nullable(v.string()),
    UnderPayout: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
    UpdatedUtc: v.nullable(v.string()),
    VenueId: v.nullable(v.pipe(v.number(), v.integer())),
    VenueType: v.nullable(v.string()),
    Week: v.nullable(v.pipe(v.number(), v.integer())),
    Winner: v.nullable(v.string()),
  }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const DfsSlateGameSchema = v.partial(
  v.object({
    Game: GameSchema,
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    OperatorGameID: v.nullable(v.pipe(v.number(), v.integer())),
    RemovedByOperator: v.nullable(v.boolean()),
    SlateGameID: v.pipe(v.number(), v.integer()),
    SlateID: v.pipe(v.number(), v.integer()),
  }),
)

export type DfsSlateGame = v.InferOutput<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = v.partial(
  v.object({
    OperatorPlayerID: v.nullable(v.string()),
    OperatorPlayerName: v.nullable(v.string()),
    OperatorPosition: v.nullable(v.string()),
    OperatorRosterSlots: v.array(v.nullable(v.string())),
    OperatorSalary: v.nullable(v.pipe(v.number(), v.integer())),
    OperatorSlatePlayerID: v.nullable(v.string()),
    PlayerGameProjectionStatID: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    RemovedByOperator: v.nullable(v.boolean()),
    SlateGameID: v.nullable(v.pipe(v.number(), v.integer())),
    SlateID: v.pipe(v.number(), v.integer()),
    SlatePlayerID: v.pipe(v.number(), v.integer()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type DfsSlatePlayer = v.InferOutput<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = v.partial(
  v.object({
    CompetitionId: v.nullable(v.pipe(v.number(), v.integer())),
    DfsSlateGames: v.array(DfsSlateGameSchema),
    DfsSlatePlayers: v.array(DfsSlatePlayerSchema),
    IsMultiDaySlate: v.nullable(v.boolean()),
    NumberOfGames: v.nullable(v.pipe(v.number(), v.integer())),
    Operator: v.nullable(v.string()),
    OperatorDay: v.nullable(v.string()),
    OperatorGameType: v.nullable(v.string()),
    OperatorName: v.nullable(v.string()),
    OperatorSlateID: v.nullable(v.pipe(v.number(), v.integer())),
    OperatorStartTime: v.nullable(v.string()),
    RemovedByOperator: v.nullable(v.boolean()),
    SalaryCap: v.nullable(v.pipe(v.number(), v.integer())),
    SlateID: v.pipe(v.number(), v.integer()),
    SlateRosterSlots: v.array(v.nullable(v.string())),
  }),
)

export type DfsSlate = v.InferOutput<typeof DfsSlateSchema>

export const PlayerSchema = v.partial(
  v.object({
    BirthCity: v.nullable(v.string()),
    BirthCountry: v.nullable(v.string()),
    BirthDate: v.nullable(v.string()),
    CommonName: v.nullable(v.string()),
    DraftKingsPosition: v.nullable(v.string()),
    FirstName: v.nullable(v.string()),
    Foot: v.nullable(v.string()),
    Gender: v.nullable(v.string()),
    Height: v.nullable(v.pipe(v.number(), v.integer())),
    InjuryBodyPart: v.nullable(v.string()),
    InjuryNotes: v.nullable(v.string()),
    InjuryStartDate: v.nullable(v.string()),
    InjuryStatus: v.nullable(v.string()),
    Jersey: v.nullable(v.pipe(v.number(), v.integer())),
    LastName: v.nullable(v.string()),
    Nationality: v.nullable(v.string()),
    PhotoUrl: v.nullable(v.string()),
    PlayerId: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    PositionCategory: v.nullable(v.string()),
    RotoWirePlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    ShortName: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
    UsaTodayHeadshotNoBackgroundUpdated: v.nullable(v.string()),
    UsaTodayHeadshotNoBackgroundUrl: v.nullable(v.string()),
    UsaTodayHeadshotUpdated: v.nullable(v.string()),
    UsaTodayHeadshotUrl: v.nullable(v.string()),
    UsaTodayPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Weight: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const PlayerGameProjectionSchema = v.partial(
  v.object({
    Assists: v.nullable(v.number()),
    BlockedShots: v.nullable(v.number()),
    Captain: v.nullable(v.boolean()),
    CornersWon: v.nullable(v.number()),
    Crosses: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DefenderCleanSheets: v.nullable(v.number()),
    DraftKingsPosition: v.nullable(v.string()),
    DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FanDuelPosition: v.nullable(v.string()),
    FanDuelSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsMondogoal: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    Fouled: v.nullable(v.number()),
    Fouls: v.nullable(v.number()),
    GameId: v.nullable(v.pipe(v.number(), v.integer())),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameId: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalOpponentId: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamId: v.nullable(v.pipe(v.number(), v.integer())),
    GoalkeeperCleanSheets: v.nullable(v.number()),
    GoalkeeperGoalsAgainst: v.nullable(v.number()),
    GoalkeeperSaves: v.nullable(v.number()),
    GoalkeeperSingleGoalAgainst: v.nullable(v.number()),
    GoalkeeperWins: v.nullable(v.number()),
    Goals: v.nullable(v.number()),
    HomeOrAway: v.nullable(v.string()),
    InjuryBodyPart: v.nullable(v.string()),
    InjuryNotes: v.nullable(v.string()),
    InjuryStartDate: v.nullable(v.string()),
    InjuryStatus: v.nullable(v.string()),
    Interceptions: v.nullable(v.number()),
    IsGameOver: v.boolean(),
    Jersey: v.nullable(v.pipe(v.number(), v.integer())),
    LastManTackle: v.nullable(v.number()),
    Minutes: v.nullable(v.number()),
    MondogoalPosition: v.nullable(v.string()),
    MondogoalSalary: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    Offsides: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentId: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentScore: v.nullable(v.number()),
    OwnGoals: v.nullable(v.number()),
    Passes: v.nullable(v.number()),
    PassesCompleted: v.nullable(v.number()),
    PenaltiesConceded: v.nullable(v.number()),
    PenaltiesWon: v.nullable(v.number()),
    PenaltyKickGoals: v.nullable(v.number()),
    PenaltyKickMisses: v.nullable(v.number()),
    PenaltyKickSaves: v.nullable(v.number()),
    PlayerId: v.nullable(v.pipe(v.number(), v.integer())),
    Position: v.nullable(v.string()),
    PositionCategory: v.nullable(v.string()),
    RedCards: v.nullable(v.number()),
    RoundId: v.nullable(v.pipe(v.number(), v.integer())),
    Score: v.nullable(v.number()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    ShortName: v.nullable(v.string()),
    Shots: v.nullable(v.number()),
    ShotsOnGoal: v.nullable(v.number()),
    Started: v.nullable(v.pipe(v.number(), v.integer())),
    StatId: v.pipe(v.number(), v.integer()),
    Suspension: v.nullable(v.boolean()),
    SuspensionReason: v.nullable(v.string()),
    Tackles: v.nullable(v.number()),
    TacklesWon: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamId: v.nullable(v.pipe(v.number(), v.integer())),
    Touches: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    UpdatedUtc: v.nullable(v.string()),
    YahooPosition: v.nullable(v.string()),
    YahooSalary: v.nullable(v.pipe(v.number(), v.integer())),
    YellowCards: v.nullable(v.number()),
    YellowRedCards: v.nullable(v.number()),
  }),
)

export type PlayerGameProjection = v.InferOutput<typeof PlayerGameProjectionSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: v.object({ format: v.picklist(['json', 'xml']), date: v.string() }),
  response: v.array(DfsSlateSchema),
})

export const getFormatInjuredPlayersCompetitionHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['xml', 'json']), 'xml'),
    competition: v.string(),
  }),
  response: v.array(PlayerSchema),
})

export const getFormatPlayerGameProjectionStatsByCompetitionCompetitionDateHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['xml', 'json']), 'xml'),
    competition: v.string(),
    date: v.string(),
  }),
  response: v.array(PlayerGameProjectionSchema),
})

export const getFormatPlayerGameProjectionStatsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
  response: v.array(PlayerGameProjectionSchema),
})

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['xml', 'json']), 'xml'),
    date: v.string(),
    playerid: v.string(),
  }),
  response: v.array(PlayerGameProjectionSchema),
})

export const getFormatUpcomingDfsSlatesByCompetitionCompetitionIdHandler = defineHandler({
  param: v.object({ format: v.picklist(['json', 'xml']), competitionId: v.string() }),
  response: v.array(DfsSlateSchema),
})

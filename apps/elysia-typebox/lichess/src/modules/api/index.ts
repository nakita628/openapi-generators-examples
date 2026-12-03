import { Elysia, t } from 'elysia'
import {
  ArenaPerfSchema,
  ArenaPositionSchema,
  ArenaRatingObjSchema,
  ArenaSheetSchema,
  ArenaStatusSchema,
  ArenaTournamentSchema,
  ArenaTournamentFullSchema,
  ArenaTournamentsSchema,
  BroadcastByUserSchema,
  BroadcastCustomPointsSchema,
  BroadcastCustomPointsPerColorSchema,
  BroadcastCustomScoringSchema,
  BroadcastGroupSchema,
  BroadcastGroupTourSchema,
  BroadcastPgnPushSchema,
  BroadcastPgnPushTagsSchema,
  BroadcastPhotosSchema,
  BroadcastRoundSchema,
  BroadcastRoundGameSchema,
  BroadcastRoundInfoSchema,
  BroadcastRoundStudyInfoSchema,
  BroadcastTopSchema,
  BroadcastTourSchema,
  BroadcastTourInfoSchema,
  BroadcastWithLastRoundSchema,
  BroadcastWithRoundsAndFullGroupSchema,
  BulkPairingSchema,
  ChallengeColorSchema,
  ChallengeJsonSchema,
  ChallengeOpenJsonSchema,
  ChallengeStatusSchema,
  ChallengeUserSchema,
  ClockSchema,
  CloudEvalSchema,
  CountSchema,
  CrosstableSchema,
  ErrorSchema,
  ExternalEngineSchema,
  ExternalEngineRegistrationSchema,
  ExternalEngineWorkSchema,
  ExternalEngineWorkCommonSchema,
  FIDEPlayerSchema,
  FIDEPlayerPhotoSchema,
  FIDEPlayerRatingsSchema,
  FideTimeControlSchema,
  FlairSchema,
  FromPositionFENSchema,
  GameColorSchema,
  GameJsonSchema,
  GameMoveAnalysisSchema,
  GameOpeningSchema,
  GamePgnSchema,
  GamePlayerAiSchema,
  GamePlayerUserSchema,
  GamePlayersSchema,
  GameSourceSchema,
  GameStatusSchema,
  GameStatusIdSchema,
  GameStatusNameSchema,
  LightUserSchema,
  LightUserOnlineSchema,
  NotFoundSchema,
  OAuthErrorSchema,
  OkSchema,
  PatronSchema,
  PatronColorSchema,
  PerfSchema,
  PerfStatSchema,
  PerfTop10Schema,
  PerfTypeSchema,
  PerfsSchema,
  PlayTimeSchema,
  PlayerGameChatSchema,
  ProfileSchema,
  PuzzleAndGameSchema,
  PuzzleBatchSelectSchema,
  PuzzleBatchSolveRequestSchema,
  PuzzleBatchSolveResponseSchema,
  PuzzleDashboardSchema,
  PuzzleGlickoSchema,
  PuzzleModePerfSchema,
  PuzzlePerformanceSchema,
  PuzzleRaceResultsSchema,
  PuzzleRacerSchema,
  PuzzleReplaySchema,
  PuzzleStormDashboardSchema,
  RatingHistorySchema,
  RatingHistoryEntrySchema,
  SimulSchema,
  SpectatorGameChatSchema,
  SpeedSchema,
  StudyImportPgnChaptersSchema,
  SwissStatusSchema,
  SwissTournamentSchema,
  SwissUnauthorisedEditSchema,
  TeamSchema,
  TeamPaginatorJsonSchema,
  TeamRequestSchema,
  TeamRequestWithUserSchema,
  TimeControlSchema,
  TitleSchema,
  Top10sSchema,
  TopUserSchema,
  TvGameSchema,
  UciVariantSchema,
  UserSchema,
  UserActivitySchema,
  UserActivityCorrespondenceGameSchema,
  UserActivityFollowListSchema,
  UserActivityScoreSchema,
  UserExtendedSchema,
  UserNoteSchema,
  UserPreferencesSchema,
  UserStreamerSchema,
  VariantSchema,
  VariantKeySchema,
  VerdictSchema,
  VerdictsSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ArenaPerf: ArenaPerfSchema,
    ArenaPosition: ArenaPositionSchema,
    ArenaRatingObj: ArenaRatingObjSchema,
    ArenaSheet: ArenaSheetSchema,
    ArenaStatus: ArenaStatusSchema,
    ArenaTournament: ArenaTournamentSchema,
    ArenaTournamentFull: ArenaTournamentFullSchema,
    ArenaTournaments: ArenaTournamentsSchema,
    BroadcastByUser: BroadcastByUserSchema,
    BroadcastCustomPoints: BroadcastCustomPointsSchema,
    BroadcastCustomPointsPerColor: BroadcastCustomPointsPerColorSchema,
    BroadcastCustomScoring: BroadcastCustomScoringSchema,
    BroadcastGroup: BroadcastGroupSchema,
    BroadcastGroupTour: BroadcastGroupTourSchema,
    BroadcastPgnPush: BroadcastPgnPushSchema,
    BroadcastPgnPushTags: BroadcastPgnPushTagsSchema,
    BroadcastPhotos: BroadcastPhotosSchema,
    BroadcastRound: BroadcastRoundSchema,
    BroadcastRoundGame: BroadcastRoundGameSchema,
    BroadcastRoundInfo: BroadcastRoundInfoSchema,
    BroadcastRoundStudyInfo: BroadcastRoundStudyInfoSchema,
    BroadcastTop: BroadcastTopSchema,
    BroadcastTour: BroadcastTourSchema,
    BroadcastTourInfo: BroadcastTourInfoSchema,
    BroadcastWithLastRound: BroadcastWithLastRoundSchema,
    BroadcastWithRoundsAndFullGroup: BroadcastWithRoundsAndFullGroupSchema,
    BulkPairing: BulkPairingSchema,
    ChallengeColor: ChallengeColorSchema,
    ChallengeJson: ChallengeJsonSchema,
    ChallengeOpenJson: ChallengeOpenJsonSchema,
    ChallengeStatus: ChallengeStatusSchema,
    ChallengeUser: ChallengeUserSchema,
    Clock: ClockSchema,
    CloudEval: CloudEvalSchema,
    Count: CountSchema,
    Crosstable: CrosstableSchema,
    Error: ErrorSchema,
    ExternalEngine: ExternalEngineSchema,
    ExternalEngineRegistration: ExternalEngineRegistrationSchema,
    ExternalEngineWork: ExternalEngineWorkSchema,
    ExternalEngineWorkCommon: ExternalEngineWorkCommonSchema,
    FIDEPlayer: FIDEPlayerSchema,
    FIDEPlayerPhoto: FIDEPlayerPhotoSchema,
    FIDEPlayerRatings: FIDEPlayerRatingsSchema,
    FideTimeControl: FideTimeControlSchema,
    Flair: FlairSchema,
    FromPositionFEN: FromPositionFENSchema,
    GameColor: GameColorSchema,
    GameJson: GameJsonSchema,
    GameMoveAnalysis: GameMoveAnalysisSchema,
    GameOpening: GameOpeningSchema,
    GamePgn: GamePgnSchema,
    GamePlayerAi: GamePlayerAiSchema,
    GamePlayerUser: GamePlayerUserSchema,
    GamePlayers: GamePlayersSchema,
    GameSource: GameSourceSchema,
    GameStatus: GameStatusSchema,
    GameStatusId: GameStatusIdSchema,
    GameStatusName: GameStatusNameSchema,
    LightUser: LightUserSchema,
    LightUserOnline: LightUserOnlineSchema,
    NotFound: NotFoundSchema,
    OAuthError: OAuthErrorSchema,
    Ok: OkSchema,
    Patron: PatronSchema,
    PatronColor: PatronColorSchema,
    Perf: PerfSchema,
    PerfStat: PerfStatSchema,
    PerfTop10: PerfTop10Schema,
    PerfType: PerfTypeSchema,
    Perfs: PerfsSchema,
    PlayTime: PlayTimeSchema,
    PlayerGameChat: PlayerGameChatSchema,
    Profile: ProfileSchema,
    PuzzleAndGame: PuzzleAndGameSchema,
    PuzzleBatchSelect: PuzzleBatchSelectSchema,
    PuzzleBatchSolveRequest: PuzzleBatchSolveRequestSchema,
    PuzzleBatchSolveResponse: PuzzleBatchSolveResponseSchema,
    PuzzleDashboard: PuzzleDashboardSchema,
    PuzzleGlicko: PuzzleGlickoSchema,
    PuzzleModePerf: PuzzleModePerfSchema,
    PuzzlePerformance: PuzzlePerformanceSchema,
    PuzzleRaceResults: PuzzleRaceResultsSchema,
    PuzzleRacer: PuzzleRacerSchema,
    PuzzleReplay: PuzzleReplaySchema,
    PuzzleStormDashboard: PuzzleStormDashboardSchema,
    RatingHistory: RatingHistorySchema,
    RatingHistoryEntry: RatingHistoryEntrySchema,
    Simul: SimulSchema,
    SpectatorGameChat: SpectatorGameChatSchema,
    Speed: SpeedSchema,
    StudyImportPgnChapters: StudyImportPgnChaptersSchema,
    SwissStatus: SwissStatusSchema,
    SwissTournament: SwissTournamentSchema,
    SwissUnauthorisedEdit: SwissUnauthorisedEditSchema,
    Team: TeamSchema,
    TeamPaginatorJson: TeamPaginatorJsonSchema,
    TeamRequest: TeamRequestSchema,
    TeamRequestWithUser: TeamRequestWithUserSchema,
    TimeControl: TimeControlSchema,
    Title: TitleSchema,
    Top10s: Top10sSchema,
    TopUser: TopUserSchema,
    TvGame: TvGameSchema,
    UciVariant: UciVariantSchema,
    User: UserSchema,
    UserActivity: UserActivitySchema,
    UserActivityCorrespondenceGame: UserActivityCorrespondenceGameSchema,
    UserActivityFollowList: UserActivityFollowListSchema,
    UserActivityScore: UserActivityScoreSchema,
    UserExtended: UserExtendedSchema,
    UserNote: UserNoteSchema,
    UserPreferences: UserPreferencesSchema,
    UserStreamer: UserStreamerSchema,
    Variant: VariantSchema,
    VariantKey: VariantKeySchema,
    Verdict: VerdictSchema,
    Verdicts: VerdictsSchema,
  })
  .get('/api/users/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiUsersStatusQuery,
    response: { 200: ApiModel.apiUsersStatusResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Get real-time users status',
      description:
        "Read the `online`, `playing` and `streaming` flags of several users.\nThis API is very fast and cheap on lichess side.\nSo you can call it quite often (like once every 5 seconds).\nUse it to track players and know when they're connected on lichess and playing games.\n",
      operationId: 'apiUsersStatus',
    },
  })
  .get('/api/player', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Top10s' },
    detail: {
      tags: ['Users'],
      summary: 'Get all top 10',
      description:
        'Get the top 10 players for each speed and variant.\nSee <https://lichess.org/player>.\n',
      operationId: 'player',
    },
  })
  .get('/api/player/top/:nb/:perfType', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.playerTopNbPerfTypeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get one leaderboard',
      description:
        'Get the leaderboard for a single speed or variant (a.k.a. `perfType`).\nThere is no leaderboard for correspondence or puzzles.\nSee <https://lichess.org/player/top/bullet>.\n',
      operationId: 'playerTopNbPerfType',
    },
  })
  .get('/api/user/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserParams,
    query: ApiModel.apiUserQuery,
    response: { 200: 'UserExtended' },
    detail: {
      tags: ['Users'],
      summary: 'Get user public data',
      description: 'Read public data of a user.\n',
      operationId: 'apiUser',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/user/:username/rating-history', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserRatingHistoryParams,
    response: { 200: 'RatingHistory' },
    detail: {
      tags: ['Users'],
      summary: 'Get rating history of a user',
      description:
        'Read rating history of a user, for all perf types.\nThere is at most one entry per day.\nFormat of an entry is `[year, month, day, rating]`.\n`month` starts at zero (January).\n\nNote: Rating history is generated on demand by [Authenticated OAuth requests](#description/authentication).\nUnauthenticated requests will return a cached version of the rating history if present, otherwise an empty array.\n',
      operationId: 'apiUserRatingHistory',
    },
  })
  .get('/api/user/:username/perf/:perf', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserPerfParams,
    response: { 200: 'PerfStat' },
    detail: {
      tags: ['Users'],
      summary: 'Get performance statistics of a user',
      description:
        'Read performance statistics of a user, for a single performance.\nSimilar to the [performance pages on the website](https://lichess.org/@/thibault/perf/bullet).\n',
      operationId: 'apiUserPerf',
    },
  })
  .get('/api/user/:username/activity', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserActivityParams,
    response: { 200: ApiModel.apiUserActivityResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Get user activity',
      description: 'Read data to generate the activity feed of a user.\n',
      operationId: 'apiUserActivity',
    },
  })
  .get('/api/puzzle/daily', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PuzzleAndGame' },
    detail: {
      tags: ['Puzzles'],
      summary: 'Get the daily puzzle',
      description: 'Get the daily Lichess puzzle in JSON format.\n',
      operationId: 'apiPuzzleDaily',
    },
  })
  .get('/api/puzzle/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiPuzzleIdParams,
    response: { 200: 'PuzzleAndGame' },
    detail: {
      tags: ['Puzzles'],
      summary: 'Get a puzzle by its ID',
      description: 'Get a single Lichess puzzle in JSON format.',
      operationId: 'apiPuzzleId',
    },
  })
  .get('/api/puzzle/next', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiPuzzleNextQuery,
    response: { 200: 'PuzzleAndGame' },
    detail: {
      tags: ['Puzzles'],
      summary: 'Get a new puzzle',
      description:
        'Get a random Lichess puzzle in JSON format.\n\nIf authenticated, only returns puzzles that the user has never seen before.\n\n**DO NOT** use this endpoint to enumerate puzzles for mass download. Instead, download the [full public puzzle database](https://database.lichess.org/#puzzles).\n',
      operationId: 'apiPuzzleNext',
      security: [{ OAuth2: ['puzzle:read'] }],
    },
  })
  .get('/api/puzzle/batch/:angle', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiPuzzleBatchSelectParams,
    query: ApiModel.apiPuzzleBatchSelectQuery,
    response: { 200: 'PuzzleBatchSelect' },
    detail: {
      tags: ['Puzzles'],
      summary: 'Get multiple puzzles at once',
      description:
        'Get a batch of random Lichess puzzles in JSON format.\n\nIf authenticated, only returns puzzles that the user has never seen before.\n\n**DO NOT** use this endpoint to enumerate puzzles for mass download. Instead, download the [full public puzzle database](https://database.lichess.org/#puzzles).\n',
      operationId: 'apiPuzzleBatchSelect',
      security: [{ OAuth2: ['puzzle:read'] }],
    },
  })
  .post('/api/puzzle/batch/:angle', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiPuzzleBatchSolveParams,
    query: ApiModel.apiPuzzleBatchSolveQuery,
    body: 'PuzzleBatchSolveRequest',
    response: { 200: 'PuzzleBatchSolveResponse' },
    detail: {
      tags: ['Puzzles'],
      summary: 'Solve multiple puzzles at once',
      description: 'Set puzzles as solved and update ratings.\n',
      operationId: 'apiPuzzleBatchSolve',
      security: [{ OAuth2: ['puzzle:write'] }],
    },
  })
  .get('/api/puzzle/activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiPuzzleActivityQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Puzzles'],
      summary: 'Get your puzzle activity',
      description:
        'Download your puzzle activity in [ndjson](#description/streaming-with-nd-json) format.\nPuzzle activity is sorted by reverse chronological order (most recent first)\nWe recommend streaming the response, for it can be very long.\n',
      operationId: 'apiPuzzleActivity',
      security: [{ OAuth2: ['puzzle:read'] }],
    },
  })
  .get('/api/puzzle/replay/:days/:theme', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiPuzzleReplayParams,
    response: { 200: 'PuzzleReplay', 404: ApiModel.apiPuzzleReplayResponse404 },
    detail: {
      tags: ['Puzzles'],
      summary: 'Get puzzles to replay',
      description: 'Gets the puzzle IDs of remaining puzzles to re-attempt in JSON format.',
      operationId: 'apiPuzzleReplay',
      security: [{ OAuth2: ['puzzle:read'] }],
    },
  })
  .get('/api/puzzle/dashboard/:days', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiPuzzleDashboardParams,
    response: { 200: 'PuzzleDashboard' },
    detail: {
      tags: ['Puzzles'],
      summary: 'Get your puzzle dashboard',
      description:
        'Download your [puzzle dashboard](https://lichess.org/training/dashboard/30/dashboard) as JSON.\nAlso includes all puzzle themes played, with aggregated results.\nAllows re-creating the [improvement/strengths](https://lichess.org/training/dashboard/30/improvementAreas) interfaces.\n',
      operationId: 'apiPuzzleDashboard',
      security: [{ OAuth2: ['puzzle:read'] }],
    },
  })
  .get('/api/storm/dashboard/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiStormDashboardParams,
    query: ApiModel.apiStormDashboardQuery,
    response: { 200: 'PuzzleStormDashboard' },
    detail: {
      tags: ['Puzzles'],
      summary: 'Get the storm dashboard of a player',
      description:
        'Download the [storm dashboard](https://lichess.org/storm/dashboard/mrbasso) of any player as JSON.\nContains the aggregated highscores, and the history of storm runs aggregated by days.\nUse `?days=0` if you only care about the highscores.\n',
      operationId: 'apiStormDashboard',
    },
  })
  .post('/api/racer', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PuzzleRacer' },
    detail: {
      tags: ['Puzzles'],
      summary: 'Create and join a puzzle race',
      description:
        'Create a new private [puzzle race](https://lichess.org/racer).\nThe Lichess user who creates the race must join the race page,\nand manually start the race when enough players have joined.\n- <https://lichess.org/racer>\n',
      operationId: 'racerPost',
      security: [{ OAuth2: ['racer:write'] }],
    },
  })
  .get('/api/racer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.racerGetParams,
    response: { 200: 'PuzzleRaceResults', 404: 'NotFound' },
    detail: {
      tags: ['Puzzles'],
      summary: 'Get puzzle race results',
      description:
        'Get the results of a [puzzle race](https://lichess.org/racer).\nReturns information about players, puzzles, and the current status of the race.\n- <https://lichess.org/racer>\n\nNote that Lichess puzzle races are not persisted, and are only available\nfor 30 minutes. After that delay, they are permanently deleted.\n',
      operationId: 'racerGet',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiUsersQuery,
    response: { 200: ApiModel.apiUsersResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Get users by ID',
      description:
        'Get up to 300 users by their IDs. Users are returned in the same order as the IDs.\nThe method is `POST` to allow a longer list of IDs to be sent in the request body.\nPlease do not try to download all the Lichess users with this endpoint, or any other endpoint.\nAn API is not a way to fully export a website. We do not provide a full download of the Lichess users.\nThis endpoint is limited to 10,000 users every 10 minutes, and 150,000 every day, when the request is authenticated.\nFewer when the request is anonymous.\n',
      operationId: 'apiUsers',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserExtended' },
    detail: {
      tags: ['Account'],
      summary: 'Get my profile',
      description: 'Public information about the logged in user.\n',
      operationId: 'accountMe',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/account/email', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.accountEmailResponse200 },
    detail: {
      tags: ['Account'],
      summary: 'Get my email address',
      description: 'Read the email address of the logged in user.\n',
      operationId: 'accountEmail',
      security: [{ OAuth2: ['email:read'] }],
    },
  })
  .get('/api/account/preferences', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.accountResponse200 },
    detail: {
      tags: ['Account'],
      summary: 'Get my preferences',
      description:
        'Read the preferences of the logged in user.\n- <https://lichess.org/account/preferences/game-display>\n- <https://github.com/ornicar/lila/blob/master/modules/pref/src/main/Pref.scala>\n',
      operationId: 'account',
      security: [{ OAuth2: ['preference:read'] }],
    },
  })
  .get('/api/account/kid', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.accountKidResponse200 },
    detail: {
      tags: ['Account'],
      summary: 'Get my kid mode status',
      description:
        'Read the kid mode status of the logged in user.\n- <https://lichess.org/account/kid>\n',
      operationId: 'accountKid',
      security: [{ OAuth2: ['preference:read'] }],
    },
  })
  .post('/api/account/kid', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.accountKidPostQuery,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Account'],
      summary: 'Set my kid mode status',
      description:
        'Set the kid mode status of the logged in user.\n- <https://lichess.org/account/kid>\n',
      operationId: 'accountKidPost',
      security: [{ OAuth2: ['preference:write'] }],
    },
  })
  .get('/api/game/:gameId/chat', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.gameChatGetParams,
    response: { 200: 'SpectatorGameChat' },
    detail: {
      tags: ['Games'],
      summary: 'Fetch the spectator game chat',
      description:
        'Get the messages posted in the public spectator chat of a game.\n\nGames also have a private players chat, which only the 2 players can see.\n',
      operationId: 'gameChatGet',
    },
  })
  .get('/api/user/:username/current-game', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserCurrentGameParams,
    query: ApiModel.apiUserCurrentGameQuery,
    headers: ApiModel.apiUserCurrentGameHeaders,
    response: { 200: ApiModel.apiUserCurrentGameResponse200 },
    detail: {
      tags: ['Games'],
      summary: 'Export ongoing game of a user',
      description:
        'Download the ongoing game, or the last game played, of a user.\nAvailable in either PGN or JSON format.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
      operationId: 'apiUserCurrentGame',
    },
  })
  .get('/api/games/user/:username', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiGamesUserParams,
    query: ApiModel.apiGamesUserQuery,
    headers: ApiModel.apiGamesUserHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Games'],
      summary: 'Export games of a user',
      description:
        'Download all games of any user in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by reverse chronological order (most recent first).\nWe recommend streaming the response, for it can be very long.\n<https://lichess.org/@/german11> for instance has more than 500,000 games.\nThe game stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 games per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 games per second\n  - Authenticated, downloading your own games: 60 games per second\n',
      operationId: 'apiGamesUser',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/games/export/_ids', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.gamesExportIdsQuery,
    headers: ApiModel.gamesExportIdsHeaders,
    response: { 200: ApiModel.gamesExportIdsResponse200 },
    detail: {
      tags: ['Games'],
      summary: 'Export games by IDs',
      description:
        'Download games by IDs in PGN or [ndjson](#description/streaming-with-nd-json) format, depending on the request `Accept` header.\nGames are sorted by reverse chronological order (most recent first)\nThe method is `POST` so a longer list of IDs can be sent in the request body.\n300 IDs can be submitted.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
      operationId: 'gamesExportIds',
    },
  })
  .post('/api/stream/games-by-users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.gamesByUsersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Games'],
      summary: 'Stream games of users',
      description:
        'Stream the games played between a list of users, in real time.\nOnly games where **both players** are part of the list are included.\nThe stream emits an event each time a game is started or finished.\nTo also get all current ongoing games at the beginning of the stream, use the `withCurrentGames` flag.\nGames are streamed as [ndjson](#description/streaming-with-nd-json).\nMaximum number of users: 300.\nThe method is `POST` so a longer list of IDs can be sent in the request body.\n',
      operationId: 'gamesByUsers',
    },
  })
  .post('/api/stream/games/:streamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.gamesByIdsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Games'],
      summary: 'Stream games by IDs',
      description:
        'Creates a stream of games from an arbitrary streamId, and a list of game IDs.\nThe stream first outputs the games that already exists, then emits an event each time a game is started or finished.\nGames are streamed as [ndjson](#description/streaming-with-nd-json).\nMaximum number of games: 500 for anonymous requests, or 1000 for [OAuth2 authenticated](#description/authentication) requests.\nWhile the stream is open, it is possible to [add new game IDs to watch](#tag/games/POST/api/stream/games/{streamId}/add).\n',
      operationId: 'gamesByIds',
    },
  })
  .post('/api/stream/games/:streamId/add', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.gamesByIdsAddParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Games'],
      summary: 'Add game IDs to stream',
      description:
        'Add new game IDs for [an existing stream](#tag/games/POST/api/stream/games/{streamId}) to watch.\nThe stream will immediately outputs the games that already exists, then emit an event each time a game is started or finished.\n',
      operationId: 'gamesByIdsAdd',
    },
  })
  .get('/api/account/playing', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiAccountPlayingQuery,
    response: { 200: ApiModel.apiAccountPlayingResponse200 },
    detail: {
      tags: ['Games'],
      summary: 'Get my ongoing games',
      description:
        'Get the ongoing games of the current user.\nReal-time and correspondence games are included.\nThe most urgent games are listed first.\n',
      operationId: 'apiAccountPlaying',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/stream/game/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.streamGameParams,
    response: { 200: t.Void(), 429: ApiModel.streamGameResponse429 },
    detail: {
      tags: ['Games'],
      summary: 'Stream moves of a game',
      description:
        'Stream positions and moves of any ongoing game, in [ndjson](#description/streaming-with-nd-json).\nA description of the game is sent as a first message.\nThen a message is sent each time a move is played.\nFinally, a description of the game is sent when it finishes, and the stream is closed.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\nNo more than 8 game streams can be opened at the same time from the same IP address.\n',
      operationId: 'streamGame',
    },
  })
  .post('/api/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.gameImportBody,
    response: { 200: ApiModel.gameImportResponse200 },
    detail: {
      tags: ['Games'],
      summary: 'Import one game',
      description:
        'Import a game from PGN. See <https://lichess.org/paste>.\nRate limiting: 200 games per hour for OAuth requests, 100 games per hour for anonymous requests.\nTo broadcast ongoing games, consider [pushing to a broadcast instead](#tag/broadcasts/POST/api/broadcast/round/{broadcastRoundId}/push).\nTo analyse a position or a line, just construct an analysis board URL (most standard tags supported if URL-encoded):\n[https://lichess.org/analysis/pgn/e4_e5_Nf3_Nc6_Bc4_Bc5_Bxf7+](https://lichess.org/analysis/pgn/e4_e5_Nf3_Nc6_Bc4_Bc5_Bxf7+)\n',
      operationId: 'gameImport',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/games/export/imports', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Games'],
      summary: 'Export your imported games',
      description: 'Download all games imported by you. Games are exported in PGN format.',
      operationId: 'apiImportedGamesUser',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/games/export/bookmarks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiExportBookmarksQuery,
    headers: ApiModel.apiExportBookmarksHeaders,
    response: { 200: ApiModel.apiExportBookmarksResponse200 },
    detail: {
      tags: ['Games'],
      summary: 'Export your bookmarked games',
      description:
        'Download all games bookmarked by you, in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by reverse chronological order (most recent first).\nWe recommend streaming the response, for it can be very long.\n',
      operationId: 'apiExportBookmarks',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/version', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.apiVersionResponse200 },
    detail: {
      tags: ['Server'],
      summary: 'Get server version',
      description:
        'Get the date and git commit of the server code currently deployed.\nSource code: [github.com/lichess-org/lila](https://github.com/lichess-org/lila).\n',
      operationId: 'apiVersion',
    },
  })
  .get('/api/tv/channels', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.tvChannelsResponse200 },
    detail: {
      tags: ['TV'],
      summary: 'Get current TV games',
      description:
        'Get basic info about the best games being played for each speed and variant,\nbut also computer games and bot games.\nSee [lichess.org/tv](https://lichess.org/tv).\n',
      operationId: 'tvChannels',
    },
  })
  .get('/api/tv/feed', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['TV'],
      summary: 'Stream current TV game',
      description:
        'Stream positions and moves of the current [TV game](https://lichess.org/tv) in [ndjson](#description/streaming-with-nd-json).\nTry it with `curl https://lichess.org/api/tv/feed`.\n',
      operationId: 'tvFeed',
    },
  })
  .get('/api/tv/:channel/feed', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tvChannelFeedParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['TV'],
      summary: 'Stream current TV game of a TV channel',
      description:
        "Stream positions and moves of a current [TV channel's game](https://lichess.org/tv/rapid) in [ndjson](#description/streaming-with-nd-json).\nTry it with `curl https://lichess.org/api/tv/rapid/feed`.\n",
      operationId: 'tvChannelFeed',
    },
  })
  .get('/api/tv/:channel', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tvChannelGamesParams,
    query: ApiModel.tvChannelGamesQuery,
    headers: ApiModel.tvChannelGamesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['TV'],
      summary: 'Get best ongoing games of a TV channel',
      description:
        'Get a list of ongoing games for a given TV channel. Similar to [lichess.org/games](https://lichess.org/games).\nAvailable in PGN or [ndjson](#description/streaming-with-nd-json) format, depending on the request `Accept` header.\n',
      operationId: 'tvChannelGames',
    },
  })
  .get('/api/tournament', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ArenaTournaments' },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Get current tournaments',
      description:
        'Get recently active and finished tournaments.\nThis API is used to display the [Lichess tournament schedule](https://lichess.org/tournament).\n',
      operationId: 'apiTournament',
    },
  })
  .post('/api/tournament', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.apiTournamentPostBody,
    response: { 200: 'ArenaTournamentFull', 400: 'Error' },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Create a new Arena tournament',
      description:
        'Create a public or private Arena tournament.\nThis endpoint mirrors the form on <https://lichess.org/tournament/new>.\nYou can create up to 12 public tournaments per day, or 24 private tournaments.\nA team battle can be created by specifying the `teamBattleByTeam` argument.\nAdditional restrictions:\n  - clockTime + clockIncrement > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n  - Clock time in comparison to tournament length must be reasonable: 3 <= (minutes * 60) / (96 * clockTime + 48 * clockIncrement + 15) <= 150\n',
      operationId: 'apiTournamentPost',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .get('/api/tournament/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tournamentParams,
    query: ApiModel.tournamentQuery,
    response: { 200: 'ArenaTournamentFull' },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Get info about an Arena tournament',
      description:
        "Get detailed info about recently finished, current, or upcoming tournament's duels, player standings, and other info.\n",
      operationId: 'tournament',
    },
  })
  .post('/api/tournament/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTournamentUpdateParams,
    body: ApiModel.apiTournamentUpdateBody,
    response: { 200: 'ArenaTournamentFull', 400: 'Error' },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Update an Arena tournament',
      description:
        'Update an Arena tournament.\nBe mindful not to make important changes to ongoing tournaments.\nCan be used to update a team battle.\nAdditional restrictions:\n  - clockTime + clockIncrement > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n  - Clock time in comparison to tournament length must be reasonable: 3 <= (minutes * 60) / (96 * clockTime + 48 * clockIncrement + 15) <= 150\n',
      operationId: 'apiTournamentUpdate',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .post('/api/tournament/:id/join', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTournamentJoinParams,
    body: ApiModel.apiTournamentJoinBody,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Join an Arena tournament',
      description:
        'Join an Arena tournament, possibly with a password and/or a team.\nAlso unpauses if you had previously [paused](#tag/arena-tournaments/POST/api/tournament/{id}/withdraw) the tournament.\n',
      operationId: 'apiTournamentJoin',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .post('/api/tournament/:id/withdraw', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTournamentWithdrawParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Pause or leave an Arena tournament',
      description:
        "Leave a future Arena tournament, or take a break on an ongoing Arena tournament.\nIt's possible to join again later. Points and streaks are preserved.\n",
      operationId: 'apiTournamentWithdraw',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .post('/api/tournament/:id/terminate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTournamentTerminateParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Terminate an Arena tournament',
      description: 'Terminate an Arena tournament\n',
      operationId: 'apiTournamentTerminate',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .post('/api/tournament/team-battle/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTournamentTeamBattlePostParams,
    body: ApiModel.apiTournamentTeamBattlePostBody,
    response: { 200: 'ArenaTournamentFull', 400: 'Error' },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Update a team battle',
      description:
        'Set the teams and number of leaders of a team battle.\nTo update the other attributes of a team battle, use the [tournament update endpoint](#tag/arena-tournaments/POST/api/tournament/{id}).\n',
      operationId: 'apiTournamentTeamBattlePost',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .get('/api/tournament/:id/games', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.gamesByTournamentParams,
    query: ApiModel.gamesByTournamentQuery,
    headers: ApiModel.gamesByTournamentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Export games of an Arena tournament',
      description:
        'Download games of a tournament in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by reverse chronological order (most recent first).\nThe game stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 games per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 games per second\n',
      operationId: 'gamesByTournament',
    },
  })
  .get('/api/tournament/:id/results', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resultsByTournamentParams,
    query: ApiModel.resultsByTournamentQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Get results of an Arena tournament',
      description:
        'Players of an Arena tournament, with their score and performance, sorted by rank (best first).\n**Players are streamed as [ndjson](#description/streaming-with-nd-json)**, i.e. one JSON object per line.\nIf called on an ongoing tournament, results can be inconsistent\ndue to ranking changes while the players are being streamed.\nUse on finished tournaments for guaranteed consistency.\n',
      operationId: 'resultsByTournament',
    },
  })
  .get('/api/tournament/:id/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.teamsByTournamentParams,
    response: { 200: ApiModel.teamsByTournamentResponse200 },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Get team standing of a team battle',
      description:
        'Teams of a team battle tournament, with top players, sorted by rank (best first).\n',
      operationId: 'teamsByTournament',
    },
  })
  .get('/api/user/:username/tournament/created', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserNameTournamentCreatedParams,
    query: ApiModel.apiUserNameTournamentCreatedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Get tournaments created by a user',
      description:
        'Get all tournaments created by a given user.\nTournaments are sorted by reverse chronological order of start date (last starting first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\nThe stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 tournaments per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 tournaments per second\n  - Authenticated, downloading your own tournaments: 50 tournaments per second\n',
      operationId: 'apiUserNameTournamentCreated',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/user/:username/tournament/played', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiUserNameTournamentPlayedParams,
    query: ApiModel.apiUserNameTournamentPlayedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tournaments (Arena)'],
      summary: 'Get tournaments played by a user',
      description:
        'Get all tournaments played by a given user.\nTournaments are sorted by reverse chronological order of start date (last played first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\nThe stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 tournaments per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 tournaments per second\n  - Authenticated, downloading your own tournaments: 50 tournaments per second\n',
      operationId: 'apiUserNameTournamentPlayed',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/swiss/new/:teamId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiSwissNewParams,
    body: ApiModel.apiSwissNewBody,
    response: { 200: 'SwissTournament', 400: 'Error' },
    detail: {
      tags: ['Tournaments (Swiss)'],
      summary: 'Create a new Swiss tournament',
      description:
        'Create a Swiss tournament for your team.\nThis endpoint mirrors the Swiss tournament form from your team pagee.\nYou can create up to 12 tournaments per day.\nAdditional restrictions:\n  - clock.limit + clock.increment > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n',
      operationId: 'apiSwissNew',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .get('/api/swiss/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.swissParams,
    response: { 200: 'SwissTournament' },
    detail: {
      tags: ['Tournaments (Swiss)'],
      summary: 'Get info about a Swiss tournament',
      description: 'Get detailed info about a Swiss tournament.\n',
      operationId: 'swiss',
    },
  })
  .post('/api/swiss/:id/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiSwissUpdateParams,
    body: ApiModel.apiSwissUpdateBody,
    response: { 200: 'SwissTournament', 400: 'Error', 401: 'SwissUnauthorisedEdit' },
    detail: {
      tags: ['Tournaments (Swiss)'],
      summary: 'Update a Swiss tournament',
      description:
        'Update a Swiss tournament.\nBe mindful not to make important changes to ongoing tournaments.\nAdditional restrictions:\n  - clock.limit + clock.increment > 0\n  - 15s and 0+1 variant tournaments cannot be rated\n',
      operationId: 'apiSwissUpdate',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .post('/api/swiss/:id/schedule-next-round', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiSwissScheduleNextRoundParams,
    body: ApiModel.apiSwissScheduleNextRoundBody,
    response: { 204: t.Void(), 400: 'Error', 401: 'SwissUnauthorisedEdit' },
    detail: {
      tags: ['Tournaments (Swiss)'],
      summary: 'Manually schedule the next round',
      description:
        'Manually schedule the next round date and time of a Swiss tournament.\nThis sets the `roundInterval` field to `99999999`, i.e. manual scheduling.\nAll further rounds will need to be manually scheduled, unless the `roundInterval` field is changed back to automatic scheduling.\n',
      operationId: 'apiSwissScheduleNextRound',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .post('/api/swiss/:id/join', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiSwissJoinParams,
    body: ApiModel.apiSwissJoinBody,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Tournaments (Swiss)'],
      summary: 'Join a Swiss tournament',
      description: 'Join a Swiss tournament, possibly with a password.\n',
      operationId: 'apiSwissJoin',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .post('/api/swiss/:id/withdraw', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiSwissWithdrawParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Tournaments (Swiss)'],
      summary: 'Pause or leave a swiss tournament',
      description:
        "Leave a future Swiss tournament, or take a break on an ongoing Swiss tournament.\nIt's possible to join again later. Points are preserved.\n",
      operationId: 'apiSwissWithdraw',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .post('/api/swiss/:id/terminate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiSwissTerminateParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Tournaments (Swiss)'],
      summary: 'Terminate a Swiss tournament',
      description: 'Terminate a Swiss tournament\n',
      operationId: 'apiSwissTerminate',
      security: [{ OAuth2: ['tournament:write'] }],
    },
  })
  .get('/api/swiss/:id/games', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.gamesBySwissParams,
    query: ApiModel.gamesBySwissQuery,
    headers: ApiModel.gamesBySwissHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tournaments (Swiss)'],
      summary: 'Export games of a Swiss tournament',
      description:
        'Download games of a swiss tournament in PGN or [ndjson](#description/streaming-with-nd-json) format.\nGames are sorted by chronological order.\nThe game stream is throttled, depending on who is making the request:\n  - Anonymous request: 20 games per second\n  - [OAuth2 authenticated](#description/authentication) request: 30 games per second\n',
      operationId: 'gamesBySwiss',
    },
  })
  .get('/api/swiss/:id/results', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resultsBySwissParams,
    query: ApiModel.resultsBySwissQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tournaments (Swiss)'],
      summary: 'Get results of a swiss tournament',
      description:
        'Players of a swiss tournament, with their score and performance, sorted by rank (best first).\nPlayers are streamed as [ndjson](#description/streaming-with-nd-json).\nIf called on an ongoing tournament, results can be inconsistent\ndue to ranking changes while the players are being streamed.\nUse on finished tournaments for guaranteed consistency.\n',
      operationId: 'resultsBySwiss',
    },
  })
  .get('/api/team/:teamId/swiss', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTeamSwissParams,
    query: ApiModel.apiTeamSwissQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Teams', 'Tournaments (Swiss)'],
      summary: 'Get team swiss tournaments',
      description:
        'Get all swiss tournaments of a team.\nTournaments are sorted by reverse chronological order of start date (last starting first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      operationId: 'apiTeamSwiss',
    },
  })
  .post('/api/study', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.apiStudyPostBody,
    response: { 200: ApiModel.apiStudyPostResponse200, 400: 'Error' },
    detail: {
      tags: ['Studies'],
      summary: 'Create a new Study',
      description:
        'Create a [study](https://lichess.org/study), and a new empty chapter within it.\nYou can make up to 30 new studies per day.\n',
      operationId: 'apiStudyPost',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .post('/api/study/:studyId/import-pgn', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiStudyImportPGNParams,
    body: ApiModel.apiStudyImportPGNBody,
    response: { 200: 'StudyImportPgnChapters', 400: 'Error' },
    detail: {
      tags: ['Studies'],
      summary: 'Import PGN into a study',
      description:
        'Imports arbitrary PGN into an existing [study](https://lichess.org/study). Creates a new chapter in the study.\nIf the PGN contains multiple games (separated by 2 or more newlines)\nthen multiple chapters will be created within the study.\nNote that a study can contain at most 64 chapters.\n',
      operationId: 'apiStudyImportPGN',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .post('/api/study/:studyId/:chapterId/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiStudyChapterTagsParams,
    body: ApiModel.apiStudyChapterTagsBody,
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Studies'],
      summary: 'Update PGN tags of a study chapter',
      description:
        "Add, update and delete the PGN tags of a study.\nBy providing a list of PGN tags in the usual PGN format, you can:\n- Add new tags if the chapter doesn't have them yet\n- Update existing chapter tags\n- Delete existing chapter tags, by providing a tag with an empty value.\n\nThe chapter keeps the tags that you don't provide.\n",
      operationId: 'apiStudyChapterTags',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .post('/api/study/:studyId/:chapterId/moves', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiStudyChapterMovesParams,
    body: ApiModel.apiStudyChapterMovesBody,
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Studies'],
      summary: 'Update the moves of a study chapter',
      description: 'Replaces the moves tree of a study chapter.\nNo tags will be modified.\n',
      operationId: 'apiStudyChapterMoves',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .get('/api/study/by/:username/export.pgn', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.studyExportAllPgnParams,
    query: ApiModel.studyExportAllPgnQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Export all studies of a user',
      description:
        'Download all chapters of all studies of a user in PGN format.\nIf authenticated, then all public, unlisted, and private studies are included.\nIf not, only public (non-unlisted) studies are included.\n',
      operationId: 'studyExportAllPgn',
      security: [{ OAuth2: ['study:read'] }],
    },
  })
  .get('/api/study/by/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.studyListMetadataParams,
    query: ApiModel.studyListMetadataQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'List studies of a user',
      description:
        'Get metadata (name and dates) of all studies of a user.\nIf authenticated, then all public, unlisted, and private studies are included.\nIf not, only public (non-unlisted) studies are included.\nStudies are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      operationId: 'studyListMetadata',
      security: [{ OAuth2: ['study:read'] }],
    },
  })
  .delete('/api/study/:studyId/:chapterId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiStudyStudyIdChapterIdDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Delete a study chapter',
      description:
        'Delete a chapter of a study you own. This is definitive.\nA study must have at least one chapter; so if you delete the last chapter,\nan empty one will be automatically created to replace it.\n',
      operationId: 'apiStudyStudyIdChapterIdDelete',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .get('/api/broadcast', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.broadcastsOfficialQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Get official broadcasts',
      description:
        'Returns active (a round is scheduled or ongoing) official broadcasts sorted by tier. \nAfter that, returns finished broadcasts sorted by most recent sync time.\nBroadcasts are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      operationId: 'broadcastsOfficial',
    },
  })
  .get('/api/broadcast/top', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.broadcastsTopQuery,
    response: { 200: 'BroadcastTop' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Get paginated top broadcast previews',
      description:
        'The same data, in the same order, as can be seen on [https://lichess.org/broadcast](/broadcast).\n',
      operationId: 'broadcastsTop',
    },
  })
  .get('/api/broadcast/by/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.broadcastsByUserParams,
    query: ApiModel.broadcastsByUserQuery,
    response: { 200: ApiModel.broadcastsByUserResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Get broadcasts created by a user',
      description:
        'Get all incoming, ongoing, and finished official broadcasts.\nThe broadcasts are sorted by created date, most recent first.\n\nIf you are authenticated as the user whose broadcasts you are requesting, you will also see your private and unlisted broadcasts.\n',
      operationId: 'broadcastsByUser',
      security: [{ OAuth2: ['study:read'] }],
    },
  })
  .get('/api/broadcast/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.broadcastsSearchQuery,
    response: { 200: ApiModel.broadcastsSearchResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Search broadcasts',
      description: 'Search across recent official broadcasts.\n',
      operationId: 'broadcastsSearch',
      security: [{ OAuth2: ['study:read'] }],
    },
  })
  .get('/api/broadcast/:broadcastTournamentSlug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.broadcastTourGetParams,
    response: { 200: 'BroadcastWithRoundsAndFullGroup' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Get a broadcast tournament',
      description: 'Get information about a broadcast tournament.\n',
      operationId: 'broadcastTourGet',
      security: [{ OAuth2: ['study:read'] }],
    },
  })
  .get(
    '/api/broadcast/:broadcastTournamentSlug/:broadcastRoundSlug/:broadcastRoundId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.broadcastRoundGetParams,
      response: { 200: 'BroadcastRound' },
      detail: {
        tags: ['Broadcasts'],
        summary: 'Get a broadcast round',
        description: 'Get information about a broadcast round.\n',
        operationId: 'broadcastRoundGet',
        security: [{ OAuth2: ['study:read'] }],
      },
    },
  )
  .post('/api/broadcast/round/:broadcastRoundId/reset', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.broadcastRoundResetParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Reset a broadcast round',
      description: 'Remove any games from the broadcast round and reset it to its initial state.\n',
      operationId: 'broadcastRoundReset',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .post('/api/broadcast/round/:broadcastRoundId/push', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.broadcastPushParams,
    response: { 200: 'BroadcastPgnPush', 400: ApiModel.broadcastPushResponse400 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Push PGN to a broadcast round',
      description: 'Update a broadcast with new PGN.\nOnly for broadcasts without a source URL.\n',
      operationId: 'broadcastPush',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .get('/api/broadcast/my-rounds', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.broadcastMyRoundsGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Get your broadcast rounds',
      description:
        "Stream all broadcast rounds you are a member of.\nAlso includes broadcasts rounds you did not create, but were invited to.\nAlso includes broadcasts rounds where you're a non-writing member. See the `writeable` flag in the response.\nRounds are ordered by rank, which is roughly chronological, most recent first, slightly pondered with popularity.\n",
      operationId: 'broadcastMyRoundsGet',
      security: [{ OAuth2: ['study:read'] }],
    },
  })
  .get('/api/fide/player/:playerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.fidePlayerGetParams,
    response: { 200: 'FIDEPlayer' },
    detail: {
      tags: ['FIDE'],
      summary: 'Get a FIDE player',
      description: 'Get information about a FIDE player.\n',
      operationId: 'fidePlayerGet',
    },
  })
  .get('/api/fide/player/:playerId/ratings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.fidePlayerRatingsParams,
    response: { 200: 'FIDEPlayerRatings' },
    detail: {
      tags: ['FIDE'],
      summary: 'Get ratings history of a FIDE player',
      description: 'Historical standard, rapid and blitz ratings of a FIDE player\n',
      operationId: 'fidePlayerRatings',
    },
  })
  .get('/api/fide/player', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.fidePlayerSearchQuery,
    response: { 200: ApiModel.fidePlayerSearchResponse200 },
    detail: {
      tags: ['FIDE'],
      summary: 'Search FIDE players',
      description: 'List of FIDE players search results for a query.\n',
      operationId: 'fidePlayerSearch',
    },
  })
  .get('/api/simul', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.apiSimulResponse200 },
    detail: {
      tags: ['Simuls'],
      summary: 'Get current simuls',
      description:
        'Get recently created, started, finished, simuls.\nCreated and finished simul lists are not exhaustives, only those with\nstrong enough host will be listed, the same filter is used to display simuls on https://lichess.org/simul.\nWhen [authenticated with OAuth2](#description/authentication), the pending list will be populated with your created, but unstarted simuls.\n',
      operationId: 'apiSimul',
    },
  })
  .get('/api/team/:teamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.teamShowParams,
    response: { 200: 'Team' },
    detail: {
      tags: ['Teams'],
      summary: 'Get a single team',
      description: 'Public info about a team. Includes the list of publicly visible leaders.',
      operationId: 'teamShow',
    },
  })
  .get('/api/team/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.teamAllQuery,
    response: { 200: 'TeamPaginatorJson' },
    detail: {
      tags: ['Teams'],
      summary: 'Get popular teams',
      description: 'Paginator of the most popular teams.\n',
      operationId: 'teamAll',
    },
  })
  .get('/api/team/of/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.teamOfUsernameParams,
    response: { 200: ApiModel.teamOfUsernameResponse200 },
    detail: {
      tags: ['Teams'],
      summary: 'Teams of a player',
      description:
        'All the teams a player is a member of.\nTeams that hide their player list are only included if you also belong to the team.\n',
      operationId: 'teamOfUsername',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/team/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.teamSearchQuery,
    response: { 200: 'TeamPaginatorJson' },
    detail: {
      tags: ['Teams'],
      summary: 'Search teams',
      description: 'Paginator of team search results for a keyword.\n',
      operationId: 'teamSearch',
    },
  })
  .get('/api/team/:teamId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.teamIdUsersParams,
    query: ApiModel.teamIdUsersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Teams'],
      summary: 'Get members of a team',
      description:
        'Members are sorted by reverse chronological order of joining the team (most recent first).\nOAuth is only required if the list of members is private.\nUp to 5,000 users are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      operationId: 'teamIdUsers',
      security: [{ OAuth2: ['team:read'] }],
    },
  })
  .get('/api/team/:teamId/arena', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiTeamArenaParams,
    query: ApiModel.apiTeamArenaQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Teams', 'Tournaments (Arena)'],
      summary: 'Get team Arena tournaments',
      description:
        'Get all Arena tournaments relevant to a team.\nTournaments are sorted by reverse chronological order of start date (last starting first).\nTournaments are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      operationId: 'apiTeamArena',
    },
  })
  .get('/api/team/:teamId/requests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.teamRequestsParams,
    query: ApiModel.teamRequestsQuery,
    response: { 200: ApiModel.teamRequestsResponse200 },
    detail: {
      tags: ['Teams'],
      summary: 'Get join requests',
      description: 'Get pending join requests of your team',
      operationId: 'teamRequests',
      security: [{ OAuth2: ['team:read'] }],
    },
  })
  .post('/api/team/:teamId/request/:userId/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.teamRequestAcceptParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Teams'],
      summary: 'Accept join request',
      description: "Accept someone's request to join your team",
      operationId: 'teamRequestAccept',
      security: [{ OAuth2: ['team:lead'] }],
    },
  })
  .post('/api/team/:teamId/request/:userId/decline', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.teamRequestDeclineParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Teams'],
      summary: 'Decline join request',
      description: "Decline someone's request to join your team",
      operationId: 'teamRequestDecline',
      security: [{ OAuth2: ['team:lead'] }],
    },
  })
  .post('/api/team/:teamId/kick/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.teamIdKickUserIdParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Teams'],
      summary: 'Kick a user from your team',
      description: 'Kick a member out of one of your teams.\n- <https://lichess.org/team>\n',
      operationId: 'teamIdKickUserId',
      security: [{ OAuth2: ['team:lead'] }],
    },
  })
  .get('/api/streamer/live', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.streamerLiveResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Get live streamers',
      description:
        'Get basic info about currently streaming users.\nThis API is very fast and cheap on lichess side.\nSo you can call it quite often (like once every 5 seconds).\n',
      operationId: 'streamerLive',
    },
  })
  .get('/api/crosstable/:user1/:user2', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiCrosstableParams,
    query: ApiModel.apiCrosstableQuery,
    response: { 200: 'Crosstable' },
    detail: {
      tags: ['Users'],
      summary: 'Get crosstable',
      description:
        'Get total number of games, and current score, of any two users.\nIf the `matchup` flag is provided, and the users are currently playing, also gets the current match game number and scores.\n',
      operationId: 'apiCrosstable',
    },
  })
  .get('/api/player/autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiPlayerAutocompleteQuery,
    response: { 200: ApiModel.apiPlayerAutocompleteResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Autocomplete usernames',
      description: 'Provides autocompletion options for an incomplete username.\n',
      operationId: 'apiPlayerAutocomplete',
      security: [{}, { OAuth2: [] }],
    },
  })
  .get('/api/user/:username/note', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.readNoteParams,
    response: { 200: ApiModel.readNoteResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Get notes for a user',
      description: 'Get the private notes that you have added for a user.\n',
      operationId: 'readNote',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/user/:username/note', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.writeNoteParams,
    body: ApiModel.writeNoteBody,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Users'],
      summary: 'Add a note for a user',
      description: 'Add a private note available only to you about this account.\n',
      operationId: 'writeNote',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/rel/following', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Relations'],
      summary: 'Get users followed by the logged in user',
      description: 'Users are streamed as [ndjson](#description/streaming-with-nd-json).\n',
      operationId: 'apiUserFollowing',
      security: [{ OAuth2: ['follow:read'] }],
    },
  })
  .post('/api/rel/follow/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.followUserParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Relations'],
      summary: 'Follow a player',
      description: 'Follow a player, adding them to your list of Lichess friends.\n',
      operationId: 'followUser',
      security: [{ OAuth2: ['follow:write'] }],
    },
  })
  .post('/api/rel/unfollow/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unfollowUserParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Relations'],
      summary: 'Unfollow a player',
      description: 'Unfollow a player, removing them from your list of Lichess friends.\n',
      operationId: 'unfollowUser',
      security: [{ OAuth2: ['follow:write'] }],
    },
  })
  .post('/api/rel/block/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.blockUserParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Relations'],
      summary: 'Block a player',
      description: 'Block a player, adding them to your list of blocked Lichess users.\n',
      operationId: 'blockUser',
      security: [{ OAuth2: ['follow:write'] }],
    },
  })
  .post('/api/rel/unblock/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unblockUserParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Relations'],
      summary: 'Unblock a player',
      description: 'Unblock a player, removing them from your list of blocked Lichess users.\n',
      operationId: 'unblockUser',
      security: [{ OAuth2: ['follow:write'] }],
    },
  })
  .get('/api/stream/event', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Board', 'Bot'],
      summary: 'Stream incoming events',
      description:
        'Stream the events reaching a lichess user in real time as [ndjson](#description/streaming-with-nd-json).\n\nAn empty line is sent every 7 seconds for keep alive purposes.\n\nEach non-empty line is a JSON object containing a `type` field. Possible values are:\n- `gameStart` Start of a game\n- `gameFinish` Completion of a game\n- `challenge` A player sends you a challenge or you challenge someone\n- `challengeCanceled` A player cancels their challenge to you\n- `challengeDeclined` The opponent declines your challenge\n\nWhen the stream opens, all current challenges and games are sent.\n\nOnly one global event stream can be active at a time. When the stream opens, the previous one with the same access token is closed.\n',
      operationId: 'apiStreamEvent',
      security: [{ OAuth2: ['challenge:read', 'bot:play', 'board:play'] }],
    },
  })
  .post('/api/board/seek', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.apiBoardSeekBody,
    response: { 200: ApiModel.apiBoardSeekResponse200, 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Create a seek',
      description:
        "Create a public seek, to start a game with a random player.\n\n### Real-time seek\n\nSpecify the `time` and `increment` clock values.\nThe response is streamed but doesn't contain any information.\n\n**Keep the connection open to keep the seek active**.\n\nIf the client closes the connection, the seek is canceled. This way, if the client terminates, the user won't be paired in a game they wouldn't play.\nWhen the seek is accepted, or expires, the server closes the connection.\n\n**Make sure to also have an [Event stream](#tag/board/GET/api/board/game/stream/{gameId}) open**, to be notified when a game starts.\nWe recommend opening the [Event stream](#tag/board/GET/api/board/game/stream/{gameId}) first, then the seek stream. This way,\nyou won't miss the game event if the seek is accepted immediately.\n\n### Correspondence seek\n\nSpecify the `days` per turn value.\nThe response is not streamed, it immediately completes with the seek ID. The seek remains active on the server until it is joined by someone.\n",
      operationId: 'apiBoardSeek',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .get('/api/board/game/stream/:gameId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameStreamParams,
    response: { 200: t.Void(), 404: 'NotFound' },
    detail: {
      tags: ['Board'],
      summary: 'Stream Board game state',
      description:
        'Stream the state of a game being played with the Board API, as [ndjson](#description/streaming-with-nd-json).\n\nUse this endpoint to get updates about the game in real-time, with a single request.\n\nEach line is a JSON object containing a `type` field. Possible values are:\n  - `gameFull` Full game data. All values are immutable, except for the `state` field.\n  - `gameState` Current state of the game. Immutable values not included. Sent when a move is played, a draw is offered, or when the game ends.\n  - `chatLine` Chat message sent by a user in the `room` "player" or "spectator".\n  - `opponentGone` Whether the opponent has left the game, and how long before you can claim a win or draw.\n\nThe first line is always of type `gameFull`.\n\nThe server closes the stream when the game ends, or if the game has already ended.\n',
      operationId: 'boardGameStream',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .post('/api/board/game/:gameId/move/:move', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameMoveParams,
    query: ApiModel.boardGameMoveQuery,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Make a Board move',
      description:
        'Make a move in a game being played with the Board API.\nThe move can also contain a draw offer/agreement.\n',
      operationId: 'boardGameMove',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .get('/api/board/game/:gameId/chat', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameChatGetParams,
    response: { 200: 'PlayerGameChat' },
    detail: {
      tags: ['Board'],
      summary: 'Fetch the player chat',
      description:
        'Get the messages posted in the private game chat, i.e. the chat between the 2 players of the game.\n\nGames can also have a public spectator chat.\n',
      operationId: 'boardGameChatGet',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .post('/api/board/game/:gameId/chat', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameChatPostParams,
    body: ApiModel.boardGameChatPostBody,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Write in the chat',
      description:
        'Post a message to the player or spectator chat, in a game being played with the Board API.\n',
      operationId: 'boardGameChatPost',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .post('/api/board/game/:gameId/abort', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameAbortParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Abort a game',
      description: 'Abort a game being played with the Board API.\n',
      operationId: 'boardGameAbort',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .post('/api/board/game/:gameId/resign', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameResignParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Resign a game',
      description: 'Resign a game being played with the Board API.\n',
      operationId: 'boardGameResign',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .post('/api/board/game/:gameId/draw/:accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameDrawParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Handle draw offers',
      description:
        "Create/accept/decline draw offers.\n- `yes`: Offer a draw, or accept the opponent's draw offer.\n- `no`: Decline a draw offer from the opponent.\n",
      operationId: 'boardGameDraw',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .post('/api/board/game/:gameId/takeback/:accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameTakebackParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Handle takeback offers',
      description:
        "Create/accept/decline takebacks.\n- `yes`: Propose a takeback, or accept the opponent's takeback offer.\n- `no`: Decline a takeback offer from the opponent.\n",
      operationId: 'boardGameTakeback',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .post('/api/board/game/:gameId/claim-victory', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameClaimVictoryParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Claim victory of a game',
      description: 'Claim victory when the opponent has left the game for a while.\n',
      operationId: 'boardGameClaimVictory',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .post('/api/board/game/:gameId/claim-draw', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameClaimDrawParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Claim draw of a game',
      description: 'Claim draw when the opponent has left the game for a while.\n',
      operationId: 'boardGameClaimDraw',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .post('/api/board/game/:gameId/berserk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.boardGameBerserkParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Board'],
      summary: 'Berserk a tournament game',
      description:
        'Go berserk on an arena tournament game. Halves the clock time, grants an extra point upon winning.\nOnly available in arena tournaments that allow berserk, and before each player has made a move.\n',
      operationId: 'boardGameBerserk',
      security: [{ OAuth2: ['board:play'] }],
    },
  })
  .get('/api/bot/online', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiBotOnlineQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Bot'],
      summary: 'Get online bots',
      description:
        'Stream the [online bot users](https://lichess.org/player/bots), as [ndjson](#description/streaming-with-nd-json).',
      operationId: 'apiBotOnline',
    },
  })
  .post('/api/bot/account/upgrade', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Bot'],
      summary: 'Upgrade to Bot account',
      description:
        'Upgrade a lichess player account into a Bot account. Only Bot accounts can use the Bot API.\nThe account **cannot have played any game** before becoming a Bot account. The upgrade is **irreversible**. The account will only be able to play as a Bot.\nTo upgrade an account to Bot, use the [official lichess-bot client](https://github.com/lichess-bot-devs/lichess-bot), or follow these steps:\n- Create an [API access token](https://lichess.org/account/oauth/token/create?scopes[]=bot:play) with "Play bot moves" permission.\n- `curl -d \'\' https://lichess.org/api/bot/account/upgrade -H "Authorization: Bearer <yourTokenHere>"`\nTo know if an account has already been upgraded, use the [Get my profile API](#tag/account/GET/api/account):\nthe `title` field should be set to `BOT`.\n',
      operationId: 'botAccountUpgrade',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .get('/api/bot/game/stream/:gameId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameStreamParams,
    response: { 200: t.Void(), 404: 'NotFound' },
    detail: {
      tags: ['Bot'],
      summary: 'Stream Bot game state',
      description:
        'Stream the state of a game being played with the Bot API, as [ndjson](#description/streaming-with-nd-json).\nUse this endpoint to get updates about the game in real-time, with a single request.\nEach line is a JSON object containing a `type` field. Possible values are:\n- `gameFull` Full game data. All values are immutable, except for the `state` field.\n- `gameState` Current state of the game. Immutable values not included.\n- `chatLine` Chat message sent by a user (or the bot itself) in the `room` "player" or "spectator".\n- `opponentGone` Whether the opponent has left the game, and how long before you can claim a win or draw.\nThe first line is always of type `gameFull`.\n',
      operationId: 'botGameStream',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .post('/api/bot/game/:gameId/move/:move', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameMoveParams,
    query: ApiModel.botGameMoveQuery,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Bot'],
      summary: 'Make a Bot move',
      description:
        'Make a move in a game being played with the Bot API.\nThe move can also contain a draw offer/agreement.\n',
      operationId: 'botGameMove',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .get('/api/bot/game/:gameId/chat', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameChatGetParams,
    response: { 200: 'PlayerGameChat' },
    detail: {
      tags: ['Bot'],
      summary: 'Fetch the game chat',
      description: 'Get the messages posted in the game chat\n',
      operationId: 'botGameChatGet',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .post('/api/bot/game/:gameId/chat', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameChatParams,
    body: ApiModel.botGameChatBody,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Bot'],
      summary: 'Write in the chat',
      description:
        'Post a message to the player or spectator chat, in a game being played with the Bot API.\n',
      operationId: 'botGameChat',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .post('/api/bot/game/:gameId/abort', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameAbortParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Bot'],
      summary: 'Abort a game',
      description: 'Abort a game being played with the Bot API.\n',
      operationId: 'botGameAbort',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .post('/api/bot/game/:gameId/resign', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameResignParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Bot'],
      summary: 'Resign a game',
      description: 'Resign a game being played with the Bot API.\n',
      operationId: 'botGameResign',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .post('/api/bot/game/:gameId/draw/:accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameDrawParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Bot'],
      summary: 'Handle draw offers',
      description:
        "Create/accept/decline draw offers with the Bot API.\n- `yes`: Offer a draw, or accept the opponent's draw offer.\n- `no`: Decline a draw offer from the opponent.\n",
      operationId: 'botGameDraw',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .post('/api/bot/game/:gameId/takeback/:accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameTakebackParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Bot'],
      summary: 'Handle takeback offers',
      description:
        "Create/accept/decline takebacks with the Bot API.\n- `yes`: Propose a takeback, or accept the opponent's takeback offer.\n- `no`: Decline a takeback offer from the opponent.\n",
      operationId: 'botGameTakeback',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .post('/api/bot/game/:gameId/claim-victory', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameClaimVictoryParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Bot'],
      summary: 'Claim victory of a game',
      description: 'Claim victory when the opponent has left the game for a while.\n',
      operationId: 'botGameClaimVictory',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .post('/api/bot/game/:gameId/claim-draw', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.botGameClaimDrawParams,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Bot'],
      summary: 'Claim draw of a game',
      description: 'Claim draw when the opponent has left the game for a while.\n',
      operationId: 'botGameClaimDraw',
      security: [{ OAuth2: ['bot:play'] }],
    },
  })
  .get('/api/challenge', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.challengeListResponse200 },
    detail: {
      tags: ['Challenges'],
      summary: 'List your challenges',
      description: 'Get a list of challenges created by or targeted at you.\n',
      operationId: 'challengeList',
      security: [{ OAuth2: ['challenge:read'] }],
    },
  })
  .post('/api/challenge/:challengeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.challengeCreateParams,
    body: ApiModel.challengeCreateBody,
    response: { 200: 'ChallengeJson', 400: 'Error' },
    detail: {
      tags: ['Challenges'],
      summary: 'Create a challenge',
      description:
        'Challenge someone to play. The targeted player can choose to accept or decline.\nIf the challenge is accepted, you will be notified on the [event stream](#tag/board/GET/api/board/game/stream/{gameId})\nthat a new game has started. The game ID will be the same as the challenge ID.\nChallenges for realtime games (not correspondence) expire after 20s if not accepted.\nTo prevent that, use the `keepAliveStream` flag described below.\n',
      operationId: 'challengeCreate',
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
    },
  })
  .get('/api/challenge/:challengeId/show', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.challengeShowParams,
    response: { 200: 'ChallengeJson' },
    detail: {
      tags: ['Challenges'],
      summary: 'Show one challenge',
      description:
        'Get details about a challenge, even if it has been recently accepted, canceled or declined.\n',
      operationId: 'challengeShow',
      security: [{ OAuth2: ['challenge:read'] }],
    },
  })
  .post('/api/challenge/:challengeId/accept', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.challengeAcceptParams,
    query: ApiModel.challengeAcceptQuery,
    response: { 200: 'Ok', 404: 'NotFound' },
    detail: {
      tags: ['Challenges'],
      summary: 'Accept a challenge',
      description:
        'Accept an incoming challenge.\nYou should receive a `gameStart` event on the [incoming events stream](#tag/board/GET/api/board/game/stream/{gameId}).\n',
      operationId: 'challengeAccept',
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
    },
  })
  .post('/api/challenge/:challengeId/decline', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.challengeDeclineParams,
    body: ApiModel.challengeDeclineBody,
    response: { 200: 'Ok', 404: 'NotFound' },
    detail: {
      tags: ['Challenges'],
      summary: 'Decline a challenge',
      description: 'Decline an incoming challenge.\n',
      operationId: 'challengeDecline',
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
    },
  })
  .post('/api/challenge/:challengeId/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.challengeCancelParams,
    query: ApiModel.challengeCancelQuery,
    response: { 200: 'Ok', 404: 'NotFound' },
    detail: {
      tags: ['Challenges'],
      summary: 'Cancel a challenge',
      description:
        'Cancel a challenge you sent, or aborts the game if the challenge was accepted, but the game was not yet played.\nNote that the ID of a game is the same as the ID of the challenge that created it.\nWorks for user challenges and open challenges alike.\n',
      operationId: 'challengeCancel',
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
    },
  })
  .post('/api/challenge/ai', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.challengeAiBody,
    response: { 201: ApiModel.challengeAiResponse201, 400: 'Error' },
    detail: {
      tags: ['Challenges'],
      summary: 'Challenge the AI',
      description:
        'Start a game with Lichess AI.\nYou will be notified on the [event stream](#tag/board/GET/api/board/game/stream/{gameId}) that a new game has started.\n',
      operationId: 'challengeAi',
      security: [{ OAuth2: ['challenge:write', 'bot:play', 'board:play'] }],
    },
  })
  .post('/api/challenge/open', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.challengeOpenBody,
    response: { 200: 'ChallengeOpenJson', 400: 'Error' },
    detail: {
      tags: ['Challenges'],
      summary: 'Open-ended challenge',
      description:
        'Create a challenge that any 2 players can join.\nShare the URL of the challenge. the first 2 players to click it will be paired for a game.\nThe response body also contains `whiteUrl` and `blackUrl`.\nYou can control which color each player gets by giving them these URLs,\ninstead of the main challenge URL.\nOpen challenges expire after 24h.\nIf the challenge creation is [authenticated with OAuth2](#description/authentication),\nthen you can use the [challenge cancel endpoint](#tag/challenges/POST/api/challenge/{challengeId}/cancel) to cancel it.\nTo directly pair 2 known players, use [this endpoint](#tag/bulk-pairings/GET/api/bulk-pairing) instead.\n',
      operationId: 'challengeOpen',
    },
  })
  .post('/api/challenge/:challengeId/start-clocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.challengeStartClocksParams,
    query: ApiModel.challengeStartClocksQuery,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Challenges'],
      summary: 'Start clocks of a game',
      description:
        'Start the clocks of a game immediately, even if a player has not yet made a move.\nRequires the OAuth tokens of both players with `challenge:write` scope.\nIf the clocks have already started, the call will have no effect.\n\nFor AI games with only one player, omit the `token2` parameter.\n',
      operationId: 'challengeStartClocks',
      security: [{ OAuth2: ['challenge:write'] }],
    },
  })
  .get('/api/bulk-pairing', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.bulkPairingListResponse200 },
    detail: {
      tags: ['Bulk pairings'],
      summary: 'View your bulk pairings',
      description: 'Get a list of bulk pairings you created.\n',
      operationId: 'bulkPairingList',
      security: [{ OAuth2: ['challenge:bulk'] }],
    },
  })
  .post('/api/bulk-pairing', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.bulkPairingCreateBody,
    response: { 200: 'BulkPairing', 400: 'Error' },
    detail: {
      tags: ['Bulk pairings'],
      summary: 'Create a bulk pairing',
      description:
        'Schedule many games at once, up to 24h in advance.\nOAuth tokens are required for all paired players, with the `challenge:write` scope.\nYou can schedule up to 500 games every 10 minutes. [Contact us](mailto:contact@lichess.org) if you need higher limits.\nIf games have a real-time clock, each player must have only one pairing.\nFor correspondence games, players can have multiple pairings within the same bulk.\n\n**The entire bulk is rejected if:**\n  - a token is missing\n  - a token is present more than once (except in correspondence)\n  - a token lacks the `challenge:write` scope\n  - a player account is closed\n  - a player is paired more than once (except in correspondence)\n  - a bulk is already scheduled to start at the same time with the same player\n  - you have 20 scheduled bulks\n  - you have 1000 scheduled games\n\nPartial bulks are never created. Either it all fails, or it all succeeds.\nWhen it fails, it does so with an error message explaining the issue.\nFailed bulks are not counted in the rate limiting, they are free.\nFix the issues, manually or programmatically, then retry to schedule the bulk.\nA successful bulk creation returns a JSON bulk document. Its ID can be used for further operations.\n',
      operationId: 'bulkPairingCreate',
      security: [{ OAuth2: ['challenge:bulk'] }],
    },
  })
  .post('/api/bulk-pairing/:id/start-clocks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.bulkPairingStartClocksParams,
    response: { 200: 'Ok', 404: 'NotFound' },
    detail: {
      tags: ['Bulk pairings'],
      summary: 'Manually start clocks',
      description:
        'Immediately start all clocks of the games of a bulk pairing.\nThis overrides the `startClocksAt` value of an existing bulk pairing.\nIf the games have not yet been created (`bulk.pairAt` is in the future), then this does nothing.\nIf the clocks have already started (`bulk.startClocksAt` is in the past), then this does nothing.\n',
      operationId: 'bulkPairingStartClocks',
      security: [{ OAuth2: ['challenge:bulk'] }],
    },
  })
  .get('/api/bulk-pairing/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.bulkPairingGetParams,
    response: { 200: 'BulkPairing', 404: 'NotFound' },
    detail: {
      tags: ['Bulk pairings'],
      summary: 'Show a bulk pairing',
      description: 'Get a single bulk pairing by its ID.\n',
      operationId: 'bulkPairingGet',
      security: [{ OAuth2: ['challenge:bulk'] }],
    },
  })
  .delete('/api/bulk-pairing/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.bulkPairingDeleteParams,
    response: { 200: 'Ok', 404: 'NotFound' },
    detail: {
      tags: ['Bulk pairings'],
      summary: 'Cancel a bulk pairing',
      description:
        'Cancel and delete a bulk pairing that is scheduled in the future.\nIf the games have already been created, then this does nothing.\nCanceling a bulk pairing does not refund the rate limit cost of that bulk pairing.\n',
      operationId: 'bulkPairingDelete',
      security: [{ OAuth2: ['challenge:bulk'] }],
    },
  })
  .get('/api/bulk-pairing/:id/games', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.bulkPairingIdGamesGetParams,
    query: ApiModel.bulkPairingIdGamesGetQuery,
    headers: ApiModel.bulkPairingIdGamesGetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Bulk pairings'],
      summary: 'Export games of a bulk pairing',
      description:
        'Download games of a bulk in PGN or [ndjson](#description/streaming-with-nd-json) format, depending on the request `Accept` header.\n',
      operationId: 'bulkPairingIdGamesGet',
      security: [{ OAuth2: ['challenge:bulk'] }],
    },
  })
  .post('/api/round/:gameId/add-time/:seconds', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.roundAddTimeParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['Challenges'],
      summary: 'Add time to the opponent clock',
      description:
        "Add seconds to the opponent's clock. Can be used to create games with time odds.\n",
      operationId: 'roundAddTime',
      security: [{ OAuth2: ['challenge:write'] }],
    },
  })
  .post('/api/token/admin-challenge', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.adminChallengeTokensBody,
    response: { 200: ApiModel.adminChallengeTokensResponse200, 400: 'Error' },
    detail: {
      tags: ['Challenges'],
      summary: 'Admin challenge tokens',
      description:
        '**This endpoint can only be used by Lichess administrators. It will not work if you do not have the appropriate permissions.** Tournament organizers should instead use [OAuth](#tag/OAuth) to obtain `challenge:write` tokens from users in order to perform bulk pairing.*\nCreate and obtain `challenge:write` tokens for multiple users.\nIf a similar token already exists for a user, it is reused. This endpoint is idempotent.\n',
      operationId: 'adminChallengeTokens',
      security: [{ OAuth2: ['web:mod'] }],
    },
  })
  .get('/api/cloud-eval', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.apiCloudEvalQuery,
    response: { 200: 'CloudEval', 404: ApiModel.apiCloudEvalResponse404 },
    detail: {
      tags: ['Analysis'],
      summary: 'Get cloud evaluation of a position.',
      description:
        'Get the cached evaluation of a position, if available.\nOpening positions have more chances of being available. There are about 320 million positions in the database.\nUp to 5 variations may be available. Variants are supported.\nUse this endpoint to fetch a few positions here and there.\nIf you want to download a lot of positions, [get the full list](https://database.lichess.org/#evals) from our exported database.\n',
      operationId: 'apiCloudEval',
    },
  })
  .get('/api/external-engine', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.apiExternalEngineListResponse200 },
    detail: {
      tags: ['External engine'],
      summary: 'List external engines',
      description:
        'Lists all external engines that have been registered for the user,\nand the credentials required to use them.\n',
      operationId: 'apiExternalEngineList',
      security: [{ OAuth2: ['engine:read'] }],
    },
  })
  .post('/api/external-engine', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExternalEngineRegistration',
    response: { 200: 'ExternalEngine' },
    detail: {
      tags: ['External engine'],
      summary: 'Create external engine',
      description:
        'Registers a new external engine for the user. It can then be selected\nand used on the analysis board.\nAfter registering, the provider should start waiting for analyis requests.\n',
      operationId: 'apiExternalEngineCreate',
      security: [{ OAuth2: ['engine:write'] }],
    },
  })
  .get('/api/external-engine/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiExternalEngineGetParams,
    response: { 200: 'ExternalEngine' },
    detail: {
      tags: ['External engine'],
      summary: 'Get external engine',
      description: 'Get properties and credentials of an external engine.\n',
      operationId: 'apiExternalEngineGet',
      security: [{ OAuth2: ['engine:read'] }],
    },
  })
  .put('/api/external-engine/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiExternalEnginePutParams,
    body: 'ExternalEngineRegistration',
    response: { 200: 'ExternalEngine' },
    detail: {
      tags: ['External engine'],
      summary: 'Update external engine',
      description: 'Updates the properties of an external engine.\n',
      operationId: 'apiExternalEnginePut',
      security: [{ OAuth2: ['engine:write'] }],
    },
  })
  .delete('/api/external-engine/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiExternalEngineDeleteParams,
    response: { 200: 'Ok' },
    detail: {
      tags: ['External engine'],
      summary: 'Delete external engine',
      description: 'Unregisters an external engine.\n',
      operationId: 'apiExternalEngineDelete',
      security: [{ OAuth2: ['engine:write'] }],
    },
  })
  .post('/api/external-engine/:id/analyse', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiExternalEngineAnalyseParams,
    body: ApiModel.apiExternalEngineAnalyseBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['External engine'],
      summary: 'Analyse with external engine',
      description:
        '**Endpoint: `https://engine.lichess.ovh/api/external-engine/{id}/analyse`**\n\nRequest analysis from an external engine.\nResponse content is streamed as [newline delimited JSON](#description/streaming-with-nd-json).\nThe properties are based on the [UCI specification](https://backscattering.de/chess/uci/#engine).\nAnalysis stops when the client goes away, the requested limit\nis reached, or the provider goes away.\n',
      operationId: 'apiExternalEngineAnalyse',
    },
  })
  .post('/api/external-engine/work', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.apiExternalEngineAcquireBody,
    response: { 200: ApiModel.apiExternalEngineAcquireResponse200, 204: t.Void() },
    detail: {
      tags: ['External engine'],
      summary: 'Acquire analysis request',
      description:
        '**Endpoint: `https://engine.lichess.ovh/api/external-engine/work`**\n\nWait for an analysis requests to any of the external engines that\nhave been registered with the given `providerSecret`.\nUses long polling.\nAfter acquiring a request, the provider should immediately\n[start streaming the results](#tag/external-engine/POST/api/external-engine/work/{id}).\n',
      operationId: 'apiExternalEngineAcquire',
    },
  })
  .post('/api/external-engine/work/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.apiExternalEngineSubmitParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['External engine'],
      summary: 'Answer analysis request',
      description:
        '**Endpoint: `https://engine.lichess.ovh/api/external-engine/work/{id}`**\n\nSubmit a stream of analysis as [UCI output](https://backscattering.de/chess/uci/#engine-info).\n* The engine should always be in `UCI_Chess960` mode.\n* `UCI_AnalyseMode` enabled if available.\n* Engine produces `info` with at least:\n  - `depth`\n  - `multipv` (between 1 and 5)\n  - `score`\n  - `nodes`\n  - `time`\n  - `pv`\n* Engine finally sends `bestmove`:\n  - with a move or `(none)`\n  - optionally, with `ponder` move\n\nThe endpoint may close the connection at any time, indicating that\nthe requester has gone away and analysis should be stopped.\n',
      operationId: 'apiExternalEngineSubmit',
    },
  })
  .post('/api/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.apiTokenBody,
    response: { 200: ApiModel.apiTokenResponse200, 400: 'OAuthError' },
    detail: {
      tags: ['OAuth'],
      summary: 'Obtain access token',
      description: 'OAuth2 token endpoint. Exchanges an authorization code for an access token.\n',
      operationId: 'apiToken',
    },
  })
  .delete('/api/token', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['OAuth'],
      summary: 'Revoke access token',
      description: 'Revokes the access token sent as Bearer for this request.',
      operationId: 'apiTokenDelete',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/token/test', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.tokenTestResponse200 },
    detail: {
      tags: ['OAuth'],
      summary: 'Test multiple OAuth tokens',
      description:
        'For up to 1000 OAuth tokens,\nreturns their associated user ID and scopes,\nor `null` if the token is invalid.\nThe method is `POST` so a longer list of tokens can be sent in the request body.\n',
      operationId: 'tokenTest',
    },
  })

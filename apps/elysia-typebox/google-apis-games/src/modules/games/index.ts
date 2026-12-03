import { Elysia, t } from 'elysia'
import {
  AchievementDefinitionSchema,
  AchievementDefinitionsListResponseSchema,
  AchievementIncrementResponseSchema,
  AchievementRevealResponseSchema,
  AchievementSetStepsAtLeastResponseSchema,
  AchievementUnlockResponseSchema,
  AchievementUpdateMultipleRequestSchema,
  AchievementUpdateMultipleResponseSchema,
  AchievementUpdateRequestSchema,
  AchievementUpdateResponseSchema,
  ApplicationSchema,
  ApplicationCategorySchema,
  ApplicationPlayerIdSchema,
  ApplicationVerifyResponseSchema,
  CategorySchema,
  CategoryListResponseSchema,
  EndPointSchema,
  EventBatchRecordFailureSchema,
  EventChildSchema,
  EventDefinitionSchema,
  EventDefinitionListResponseSchema,
  EventPeriodRangeSchema,
  EventPeriodUpdateSchema,
  EventRecordFailureSchema,
  EventRecordRequestSchema,
  EventUpdateRequestSchema,
  EventUpdateResponseSchema,
  GamesAchievementIncrementSchema,
  GamesAchievementSetStepsAtLeastSchema,
  GetMultipleApplicationPlayerIdsResponseSchema,
  ImageAssetSchema,
  InstanceSchema,
  InstanceAndroidDetailsSchema,
  InstanceIosDetailsSchema,
  InstanceWebDetailsSchema,
  LeaderboardSchema,
  LeaderboardEntrySchema,
  LeaderboardListResponseSchema,
  LeaderboardScoreRankSchema,
  LeaderboardScoresSchema,
  MetagameConfigSchema,
  PlayerSchema,
  PlayerAchievementSchema,
  PlayerAchievementListResponseSchema,
  PlayerEventSchema,
  PlayerEventListResponseSchema,
  PlayerExperienceInfoSchema,
  PlayerLeaderboardScoreSchema,
  PlayerLeaderboardScoreListResponseSchema,
  PlayerLevelSchema,
  PlayerListResponseSchema,
  PlayerScoreSchema,
  PlayerScoreListResponseSchema,
  PlayerScoreResponseSchema,
  PlayerScoreSubmissionListSchema,
  ProfileSettingsSchema,
  RevisionCheckResponseSchema,
  ScopedPlayerIdsSchema,
  ScoreSubmissionSchema,
  SnapshotSchema,
  SnapshotImageSchema,
  SnapshotListResponseSchema,
  StatsResponseSchema,
} from '../../components/schemas'
import { GamesModel } from './model'

export const games = new Elysia()
  .model({
    AchievementDefinition: AchievementDefinitionSchema,
    AchievementDefinitionsListResponse: AchievementDefinitionsListResponseSchema,
    AchievementIncrementResponse: AchievementIncrementResponseSchema,
    AchievementRevealResponse: AchievementRevealResponseSchema,
    AchievementSetStepsAtLeastResponse: AchievementSetStepsAtLeastResponseSchema,
    AchievementUnlockResponse: AchievementUnlockResponseSchema,
    AchievementUpdateMultipleRequest: AchievementUpdateMultipleRequestSchema,
    AchievementUpdateMultipleResponse: AchievementUpdateMultipleResponseSchema,
    AchievementUpdateRequest: AchievementUpdateRequestSchema,
    AchievementUpdateResponse: AchievementUpdateResponseSchema,
    Application: ApplicationSchema,
    ApplicationCategory: ApplicationCategorySchema,
    ApplicationPlayerId: ApplicationPlayerIdSchema,
    ApplicationVerifyResponse: ApplicationVerifyResponseSchema,
    Category: CategorySchema,
    CategoryListResponse: CategoryListResponseSchema,
    EndPoint: EndPointSchema,
    EventBatchRecordFailure: EventBatchRecordFailureSchema,
    EventChild: EventChildSchema,
    EventDefinition: EventDefinitionSchema,
    EventDefinitionListResponse: EventDefinitionListResponseSchema,
    EventPeriodRange: EventPeriodRangeSchema,
    EventPeriodUpdate: EventPeriodUpdateSchema,
    EventRecordFailure: EventRecordFailureSchema,
    EventRecordRequest: EventRecordRequestSchema,
    EventUpdateRequest: EventUpdateRequestSchema,
    EventUpdateResponse: EventUpdateResponseSchema,
    GamesAchievementIncrement: GamesAchievementIncrementSchema,
    GamesAchievementSetStepsAtLeast: GamesAchievementSetStepsAtLeastSchema,
    GetMultipleApplicationPlayerIdsResponse: GetMultipleApplicationPlayerIdsResponseSchema,
    ImageAsset: ImageAssetSchema,
    Instance: InstanceSchema,
    InstanceAndroidDetails: InstanceAndroidDetailsSchema,
    InstanceIosDetails: InstanceIosDetailsSchema,
    InstanceWebDetails: InstanceWebDetailsSchema,
    Leaderboard: LeaderboardSchema,
    LeaderboardEntry: LeaderboardEntrySchema,
    LeaderboardListResponse: LeaderboardListResponseSchema,
    LeaderboardScoreRank: LeaderboardScoreRankSchema,
    LeaderboardScores: LeaderboardScoresSchema,
    MetagameConfig: MetagameConfigSchema,
    Player: PlayerSchema,
    PlayerAchievement: PlayerAchievementSchema,
    PlayerAchievementListResponse: PlayerAchievementListResponseSchema,
    PlayerEvent: PlayerEventSchema,
    PlayerEventListResponse: PlayerEventListResponseSchema,
    PlayerExperienceInfo: PlayerExperienceInfoSchema,
    PlayerLeaderboardScore: PlayerLeaderboardScoreSchema,
    PlayerLeaderboardScoreListResponse: PlayerLeaderboardScoreListResponseSchema,
    PlayerLevel: PlayerLevelSchema,
    PlayerListResponse: PlayerListResponseSchema,
    PlayerScore: PlayerScoreSchema,
    PlayerScoreListResponse: PlayerScoreListResponseSchema,
    PlayerScoreResponse: PlayerScoreResponseSchema,
    PlayerScoreSubmissionList: PlayerScoreSubmissionListSchema,
    ProfileSettings: ProfileSettingsSchema,
    RevisionCheckResponse: RevisionCheckResponseSchema,
    ScopedPlayerIds: ScopedPlayerIdsSchema,
    ScoreSubmission: ScoreSubmissionSchema,
    Snapshot: SnapshotSchema,
    SnapshotImage: SnapshotImageSchema,
    SnapshotListResponse: SnapshotListResponseSchema,
    StatsResponse: StatsResponseSchema,
  })
  .get('/games/v1/achievements', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesAchievementDefinitionsListQuery,
    response: { 200: 'AchievementDefinitionsListResponse' },
    detail: {
      tags: ['achievementDefinitions'],
      description: 'Lists all the achievement definitions for your application.',
      operationId: 'games.achievementDefinitions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/achievements/updateMultiple', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesAchievementsUpdateMultipleQuery,
    body: 'AchievementUpdateMultipleRequest',
    response: { 200: 'AchievementUpdateMultipleResponse' },
    detail: {
      tags: ['achievements'],
      description: 'Updates multiple achievements for the currently authenticated player.',
      operationId: 'games.achievements.updateMultiple',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/achievements/:achievementId/increment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesAchievementsIncrementParams,
    query: GamesModel.gamesAchievementsIncrementQuery,
    response: { 200: 'AchievementIncrementResponse' },
    detail: {
      tags: ['achievements'],
      description:
        'Increments the steps of the achievement with the given ID for the currently authenticated player.',
      operationId: 'games.achievements.increment',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/achievements/:achievementId/reveal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesAchievementsRevealParams,
    query: GamesModel.gamesAchievementsRevealQuery,
    response: { 200: 'AchievementRevealResponse' },
    detail: {
      tags: ['achievements'],
      description:
        'Sets the state of the achievement with the given ID to `REVEALED` for the currently authenticated player.',
      operationId: 'games.achievements.reveal',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/achievements/:achievementId/setStepsAtLeast', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesAchievementsSetStepsAtLeastParams,
    query: GamesModel.gamesAchievementsSetStepsAtLeastQuery,
    response: { 200: 'AchievementSetStepsAtLeastResponse' },
    detail: {
      tags: ['achievements'],
      description:
        'Sets the steps for the currently authenticated player towards unlocking an achievement. If the steps parameter is less than the current number of steps that the player already gained for the achievement, the achievement is not modified.',
      operationId: 'games.achievements.setStepsAtLeast',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/achievements/:achievementId/unlock', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesAchievementsUnlockParams,
    query: GamesModel.gamesAchievementsUnlockQuery,
    response: { 200: 'AchievementUnlockResponse' },
    detail: {
      tags: ['achievements'],
      description: 'Unlocks this achievement for the currently authenticated player.',
      operationId: 'games.achievements.unlock',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/applications/getEndPoint', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesApplicationsGetEndPointQuery,
    response: { 200: 'EndPoint' },
    detail: {
      tags: ['applications'],
      description: 'Returns a URL for the requested end point type.',
      operationId: 'games.applications.getEndPoint',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/applications/played', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesApplicationsPlayedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['applications'],
      description: 'Indicate that the currently authenticated user is playing your application.',
      operationId: 'games.applications.played',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/applications/:applicationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesApplicationsGetParams,
    query: GamesModel.gamesApplicationsGetQuery,
    response: { 200: 'Application' },
    detail: {
      tags: ['applications'],
      description:
        'Retrieves the metadata of the application with the given ID. If the requested application is not available for the specified `platformType`, the returned response will not include any instance data.',
      operationId: 'games.applications.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/applications/:applicationId/verify', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesApplicationsVerifyParams,
    query: GamesModel.gamesApplicationsVerifyQuery,
    response: { 200: 'ApplicationVerifyResponse' },
    detail: {
      tags: ['applications'],
      description:
        'Verifies the auth token provided with this request is for the application with the specified ID, and returns the ID of the player it was granted for.',
      operationId: 'games.applications.verify',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/eventDefinitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesEventsListDefinitionsQuery,
    response: { 200: 'EventDefinitionListResponse' },
    detail: {
      tags: ['events'],
      description: 'Returns a list of the event definitions in this application.',
      operationId: 'games.events.listDefinitions',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesEventsListByPlayerQuery,
    response: { 200: 'PlayerEventListResponse' },
    detail: {
      tags: ['events'],
      description:
        'Returns a list showing the current progress on events in this application for the currently authenticated user.',
      operationId: 'games.events.listByPlayer',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/events', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesEventsRecordQuery,
    body: 'EventRecordRequest',
    response: { 200: 'EventUpdateResponse' },
    detail: {
      tags: ['events'],
      description:
        'Records a batch of changes to the number of times events have occurred for the currently authenticated user of this application.',
      operationId: 'games.events.record',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/leaderboards', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesLeaderboardsListQuery,
    response: { 200: 'LeaderboardListResponse' },
    detail: {
      tags: ['leaderboards'],
      description: 'Lists all the leaderboard metadata for your application.',
      operationId: 'games.leaderboards.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/leaderboards/scores', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesScoresSubmitMultipleQuery,
    body: 'PlayerScoreSubmissionList',
    response: { 200: 'PlayerScoreListResponse' },
    detail: {
      tags: ['scores'],
      description: 'Submits multiple scores to leaderboards.',
      operationId: 'games.scores.submitMultiple',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/leaderboards/:leaderboardId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesLeaderboardsGetParams,
    query: GamesModel.gamesLeaderboardsGetQuery,
    response: { 200: 'Leaderboard' },
    detail: {
      tags: ['leaderboards'],
      description: 'Retrieves the metadata of the leaderboard with the given ID.',
      operationId: 'games.leaderboards.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1/leaderboards/:leaderboardId/scores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesScoresSubmitParams,
    query: GamesModel.gamesScoresSubmitQuery,
    response: { 200: 'PlayerScoreResponse' },
    detail: {
      tags: ['scores'],
      description: 'Submits a score to the specified leaderboard.',
      operationId: 'games.scores.submit',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/leaderboards/:leaderboardId/scores/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesScoresListParams,
    query: GamesModel.gamesScoresListQuery,
    response: { 200: 'LeaderboardScores' },
    detail: {
      tags: ['scores'],
      description: 'Lists the scores in a leaderboard, starting from the top.',
      operationId: 'games.scores.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/leaderboards/:leaderboardId/window/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesScoresListWindowParams,
    query: GamesModel.gamesScoresListWindowQuery,
    response: { 200: 'LeaderboardScores' },
    detail: {
      tags: ['scores'],
      description: "Lists the scores in a leaderboard around (and including) a player's score.",
      operationId: 'games.scores.listWindow',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/metagameConfig', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesMetagameGetMetagameConfigQuery,
    response: { 200: 'MetagameConfig' },
    detail: {
      tags: ['metagame'],
      description: 'Return the metagame configuration data for the calling application.',
      operationId: 'games.metagame.getMetagameConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/players/me/multipleApplicationPlayerIds', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesPlayersGetMultipleApplicationPlayerIdsQuery,
    response: { 200: 'GetMultipleApplicationPlayerIdsResponse' },
    detail: {
      tags: ['players'],
      description:
        'Get the application player ids for the currently authenticated player across all requested games by the same developer as the calling application. This will only return ids for players that actually have an id (scoped or otherwise) with that game.',
      operationId: 'games.players.getMultipleApplicationPlayerIds',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/players/me/players/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesPlayersListParams,
    query: GamesModel.gamesPlayersListQuery,
    response: { 200: 'PlayerListResponse' },
    detail: {
      tags: ['players'],
      description: 'Get the collection of players for the currently authenticated user.',
      operationId: 'games.players.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/players/me/scopedIds', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesPlayersGetScopedPlayerIdsQuery,
    response: { 200: 'ScopedPlayerIds' },
    detail: {
      tags: ['players'],
      description: 'Retrieves scoped player identifiers for currently authenticated user.',
      operationId: 'games.players.getScopedPlayerIds',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/players/:playerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesPlayersGetParams,
    query: GamesModel.gamesPlayersGetQuery,
    response: { 200: 'Player' },
    detail: {
      tags: ['players'],
      description:
        'Retrieves the Player resource with the given ID. To retrieve the player for the currently authenticated user, set `playerId` to `me`.',
      operationId: 'games.players.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/players/:playerId/achievements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesAchievementsListParams,
    query: GamesModel.gamesAchievementsListQuery,
    response: { 200: 'PlayerAchievementListResponse' },
    detail: {
      tags: ['achievements'],
      description:
        "Lists the progress for all your application's achievements for the currently authenticated player.",
      operationId: 'games.achievements.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/players/:playerId/categories/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesMetagameListCategoriesByPlayerParams,
    query: GamesModel.gamesMetagameListCategoriesByPlayerQuery,
    response: { 200: 'CategoryListResponse' },
    detail: {
      tags: ['metagame'],
      description:
        'List play data aggregated per category for the player corresponding to `playerId`.',
      operationId: 'games.metagame.listCategoriesByPlayer',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get(
    '/games/v1/players/:playerId/leaderboards/:leaderboardId/scores/:timeSpan',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesScoresGetParams,
      query: GamesModel.gamesScoresGetQuery,
      response: { 200: 'PlayerLeaderboardScoreListResponse' },
      detail: {
        tags: ['scores'],
        description:
          "Get high scores, and optionally ranks, in leaderboards for the currently authenticated player. For a specific time span, `leaderboardId` can be set to `ALL` to retrieve data for all leaderboards in a given time span. `NOTE: You cannot ask for 'ALL' leaderboards and 'ALL' timeSpans in the same request; only one parameter may be set to 'ALL'.",
        operationId: 'games.scores.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/games'],
            Oauth2c: ['https://www.googleapis.com/auth/games'],
          },
        ],
      },
    },
  )
  .get('/games/v1/players/:playerId/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesSnapshotsListParams,
    query: GamesModel.gamesSnapshotsListQuery,
    response: { 200: 'SnapshotListResponse' },
    detail: {
      tags: ['snapshots'],
      description:
        'Retrieves a list of snapshots created by your application for the player corresponding to the player ID.',
      operationId: 'games.snapshots.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/revisions/check', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesRevisionsCheckQuery,
    response: { 200: 'RevisionCheckResponse' },
    detail: {
      tags: ['revisions'],
      description: 'Checks whether the games client is out of date.',
      operationId: 'games.revisions.check',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/snapshots/:snapshotId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesSnapshotsGetParams,
    query: GamesModel.gamesSnapshotsGetQuery,
    response: { 200: 'Snapshot' },
    detail: {
      tags: ['snapshots'],
      description: 'Retrieves the metadata for a given snapshot ID.',
      operationId: 'games.snapshots.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .get('/games/v1/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesStatsGetQuery,
    response: { 200: 'StatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        'Returns engagement and spend statistics in this application for the currently authenticated user.',
      operationId: 'games.stats.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })

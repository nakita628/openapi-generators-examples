import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AchievementDefinitionsListResponseSchema,
  AchievementIncrementResponseSchema,
  AchievementRevealResponseSchema,
  AchievementSetStepsAtLeastResponseSchema,
  AchievementUnlockResponseSchema,
  AchievementUpdateMultipleResponseSchema,
  AchievementUpdateRequestSchema,
  ApplicationSchema,
  ApplicationVerifyResponseSchema,
  CategoryListResponseSchema,
  EndPointSchema,
  EventDefinitionListResponseSchema,
  EventPeriodUpdateSchema,
  EventUpdateResponseSchema,
  GetMultipleApplicationPlayerIdsResponseSchema,
  LeaderboardListResponseSchema,
  LeaderboardSchema,
  LeaderboardScoresSchema,
  MetagameConfigSchema,
  PlayerAchievementListResponseSchema,
  PlayerEventListResponseSchema,
  PlayerLeaderboardScoreListResponseSchema,
  PlayerListResponseSchema,
  PlayerSchema,
  PlayerScoreListResponseSchema,
  PlayerScoreResponseSchema,
  RevisionCheckResponseSchema,
  ScopedPlayerIdsSchema,
  ScoreSubmissionSchema,
  SnapshotListResponseSchema,
  SnapshotSchema,
  StatsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGamesV1Achievements: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(AchievementDefinitionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1AchievementsUpdateMultiple: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'kind?': type('string').describe(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
        ),
        'updates?': type(AchievementUpdateRequestSchema)
          .array()
          .describe('The individual achievement update requests.'),
      }),
    )
    .output(AchievementUpdateMultipleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1AchievementsAchievementIdIncrement: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        achievementId: 'string',
        stepsToIncrement: 'number.integer',
        'requestId?': 'string',
      }),
    )
    .output(AchievementIncrementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1AchievementsAchievementIdReveal: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        achievementId: 'string',
      }),
    )
    .output(AchievementRevealResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1AchievementsAchievementIdSetStepsAtLeast: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        achievementId: 'string',
        steps: 'number.integer',
      }),
    )
    .output(AchievementSetStepsAtLeastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1AchievementsAchievementIdUnlock: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        achievementId: 'string',
      }),
    )
    .output(AchievementUnlockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1ApplicationsGetEndPoint: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'applicationId?': 'string',
        'endPointType?': "'END_POINT_TYPE_UNSPECIFIED' | 'PROFILE_CREATION' | 'PROFILE_SETTINGS'",
      }),
    )
    .output(EndPointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1ApplicationsPlayed: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1ApplicationsApplicationId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        applicationId: 'string',
        'language?': 'string',
        'platformType?': "'PLATFORM_TYPE_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'WEB_APP'",
      }),
    )
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1ApplicationsApplicationIdVerify: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        applicationId: 'string',
      }),
    )
    .output(ApplicationVerifyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1EventDefinitions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(EventDefinitionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1Events: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(PlayerEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1Events: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'currentTimeMillis?': type('string').describe(
          'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
        ),
        'kind?': type('string').describe(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
        ),
        'requestId?': type('string').describe(
          'The request ID used to identify this attempt to record events.',
        ),
        'timePeriods?': type(EventPeriodUpdateSchema)
          .array()
          .describe('A list of the time period updates being made in this request.'),
      }),
    )
    .output(EventUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1Leaderboards: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(LeaderboardListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1LeaderboardsScores: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'kind?': type('string').describe(
          'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
        ),
        'scores?': type(ScoreSubmissionSchema).array().describe('The score submissions.'),
      }),
    )
    .output(PlayerScoreListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1LeaderboardsLeaderboardId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        leaderboardId: 'string',
        'language?': 'string',
      }),
    )
    .output(LeaderboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1LeaderboardsLeaderboardIdScores: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        leaderboardId: 'string',
        score: 'string',
        'language?': 'string',
        'scoreTag?': 'string',
      }),
    )
    .output(PlayerScoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1LeaderboardsLeaderboardIdScoresCollection: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        leaderboardId: 'string',
        collection: "'SCORE_COLLECTION_UNSPECIFIED' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
        timeSpan: "'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'",
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(LeaderboardScoresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1LeaderboardsLeaderboardIdWindowCollection: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        leaderboardId: 'string',
        collection: "'SCORE_COLLECTION_UNSPECIFIED' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
        timeSpan: "'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'",
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'resultsAbove?': 'number.integer',
        'returnTopIfAbsent?': 'boolean',
      }),
    )
    .output(LeaderboardScoresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1MetagameConfig: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(MetagameConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1PlayersMeMultipleApplicationPlayerIds: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'applicationIds?': 'string[]',
      }),
    )
    .output(GetMultipleApplicationPlayerIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1PlayersMePlayersCollection: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        collection: "'CONNECTED' | 'VISIBLE' | 'FRIENDS_ALL'",
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(PlayerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1PlayersMeScopedIds: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(ScopedPlayerIdsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1PlayersPlayerId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        playerId: 'string',
        'language?': 'string',
        'playerIdConsistencyToken?': 'string',
      }),
    )
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1PlayersPlayerIdAchievements: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        playerId: 'string',
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'state?': "'ALL' | 'HIDDEN' | 'REVEALED' | 'UNLOCKED'",
      }),
    )
    .output(PlayerAchievementListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1PlayersPlayerIdCategoriesCollection: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        playerId: 'string',
        collection: "'COLLECTION_UNSPECIFIED' | 'ALL'",
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(CategoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpan: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        playerId: 'string',
        leaderboardId: 'string',
        timeSpan: "'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'",
        'includeRankType?':
          "'INCLUDE_RANK_TYPE_UNSPECIFIED' | 'ALL' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(PlayerLeaderboardScoreListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1PlayersPlayerIdSnapshots: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        playerId: 'string',
        'language?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(SnapshotListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1RevisionsCheck: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        clientRevision: 'string',
      }),
    )
    .output(RevisionCheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1SnapshotsSnapshotId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        snapshotId: 'string',
        'language?': 'string',
      }),
    )
    .output(SnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1Stats: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(StatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

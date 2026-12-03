import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AchievementConfigurationDetailSchema,
  AchievementConfigurationListResponseSchema,
  AchievementConfigurationSchema,
  LeaderboardConfigurationDetailSchema,
  LeaderboardConfigurationListResponseSchema,
  LeaderboardConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGamesV1configurationAchievementsAchievementId: t.procedure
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
    .output(AchievementConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGamesV1configurationAchievementsAchievementId: t.procedure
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
        'achievementType?': type(
          "'ACHIEVEMENT_TYPE_UNSPECIFIED' | 'STANDARD' | 'INCREMENTAL'",
        ).describe('The type of the achievement.'),
        'draft?': AchievementConfigurationDetailSchema.describe(
          'The draft data of the achievement.',
        ),
        'id?': type('string').describe('The ID of the achievement.'),
        'initialState?': type("'INITIAL_STATE_UNSPECIFIED' | 'HIDDEN' | 'REVEALED'").describe(
          'The initial state of the achievement.',
        ),
        'kind?': type('string').describe(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
        ),
        'published?': AchievementConfigurationDetailSchema.describe(
          'The read-only published data of the achievement.',
        ),
        'stepsToUnlock?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Steps to unlock. Only applicable to incremental achievements.'),
        'token?': type('string').describe('The token for this resource.'),
      }),
    )
    .output(AchievementConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGamesV1configurationAchievementsAchievementId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationApplicationsApplicationIdAchievements: t.procedure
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
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(AchievementConfigurationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1configurationApplicationsApplicationIdAchievements: t.procedure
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
        'achievementType?': type(
          "'ACHIEVEMENT_TYPE_UNSPECIFIED' | 'STANDARD' | 'INCREMENTAL'",
        ).describe('The type of the achievement.'),
        'draft?': AchievementConfigurationDetailSchema.describe(
          'The draft data of the achievement.',
        ),
        'id?': type('string').describe('The ID of the achievement.'),
        'initialState?': type("'INITIAL_STATE_UNSPECIFIED' | 'HIDDEN' | 'REVEALED'").describe(
          'The initial state of the achievement.',
        ),
        'kind?': type('string').describe(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
        ),
        'published?': AchievementConfigurationDetailSchema.describe(
          'The read-only published data of the achievement.',
        ),
        'stepsToUnlock?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Steps to unlock. Only applicable to incremental achievements.'),
        'token?': type('string').describe('The token for this resource.'),
      }),
    )
    .output(AchievementConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationApplicationsApplicationIdLeaderboards: t.procedure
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
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(LeaderboardConfigurationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1configurationApplicationsApplicationIdLeaderboards: t.procedure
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
        'draft?': LeaderboardConfigurationDetailSchema.describe(
          'The draft data of the leaderboard.',
        ),
        'id?': type('string').describe('The ID of the leaderboard.'),
        'kind?': type('string').describe(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
        ),
        'published?': LeaderboardConfigurationDetailSchema.describe(
          'The read-only published data of the leaderboard.',
        ),
        'scoreMax?': type('string').describe(
          'Maximum score that can be posted to this leaderboard.',
        ),
        'scoreMin?': type('string').describe(
          'Minimum score that can be posted to this leaderboard.',
        ),
        'scoreOrder?': "'SCORE_ORDER_UNSPECIFIED' | 'LARGER_IS_BETTER' | 'SMALLER_IS_BETTER'",
        'token?': type('string').describe('The token for this resource.'),
      }),
    )
    .output(LeaderboardConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationLeaderboardsLeaderboardId: t.procedure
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
      }),
    )
    .output(LeaderboardConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGamesV1configurationLeaderboardsLeaderboardId: t.procedure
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
        'draft?': LeaderboardConfigurationDetailSchema.describe(
          'The draft data of the leaderboard.',
        ),
        'id?': type('string').describe('The ID of the leaderboard.'),
        'kind?': type('string').describe(
          'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
        ),
        'published?': LeaderboardConfigurationDetailSchema.describe(
          'The read-only published data of the leaderboard.',
        ),
        'scoreMax?': type('string').describe(
          'Maximum score that can be posted to this leaderboard.',
        ),
        'scoreMin?': type('string').describe(
          'Minimum score that can be posted to this leaderboard.',
        ),
        'scoreOrder?': "'SCORE_ORDER_UNSPECIFIED' | 'LARGER_IS_BETTER' | 'SMALLER_IS_BETTER'",
        'token?': type('string').describe('The token for this resource.'),
      }),
    )
    .output(LeaderboardConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGamesV1configurationLeaderboardsLeaderboardId: t.procedure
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AchievementDefinitionsListResponseSchema,
  AchievementIncrementResponseSchema,
  AchievementRevealResponseSchema,
  AchievementSetStepsAtLeastResponseSchema,
  AchievementUnlockResponseSchema,
  AchievementUpdateMultipleRequestSchema,
  AchievementUpdateMultipleResponseSchema,
  ApplicationSchema,
  ApplicationVerifyResponseSchema,
  CategoryListResponseSchema,
  EndPointSchema,
  EventDefinitionListResponseSchema,
  EventRecordRequestSchema,
  EventUpdateResponseSchema,
  GetMultipleApplicationPlayerIdsResponseSchema,
  LeaderboardSchema,
  LeaderboardListResponseSchema,
  LeaderboardScoresSchema,
  MetagameConfigSchema,
  PlayerSchema,
  PlayerAchievementListResponseSchema,
  PlayerEventListResponseSchema,
  PlayerLeaderboardScoreListResponseSchema,
  PlayerListResponseSchema,
  PlayerScoreListResponseSchema,
  PlayerScoreResponseSchema,
  PlayerScoreSubmissionListSchema,
  RevisionCheckResponseSchema,
  ScopedPlayerIdsSchema,
  SnapshotSchema,
  SnapshotListResponseSchema,
  StatsResponseSchema,
} from '../components'

export const gamesHandler = new Hono()
  .get(
    '/games/v1/achievements',
    describeRoute({
      description: 'Lists all the achievement definitions for your application.',
      operationId: 'games.achievementDefinitions.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AchievementDefinitionsListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['achievementDefinitions'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/achievements/updateMultiple',
    describeRoute({
      description: 'Updates multiple achievements for the currently authenticated player.',
      operationId: 'games.achievements.updateMultiple',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AchievementUpdateMultipleResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['achievements'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', AchievementUpdateMultipleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/achievements/:achievementId/increment',
    describeRoute({
      description:
        'Increments the steps of the achievement with the given ID for the currently authenticated player.',
      operationId: 'games.achievements.increment',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchievementIncrementResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['achievements'],
    }),
    validator('param', type({ achievementId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        stepsToIncrement: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'requestId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/achievements/:achievementId/reveal',
    describeRoute({
      description:
        'Sets the state of the achievement with the given ID to `REVEALED` for the currently authenticated player.',
      operationId: 'games.achievements.reveal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchievementRevealResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['achievements'],
    }),
    validator('param', type({ achievementId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/achievements/:achievementId/setStepsAtLeast',
    describeRoute({
      description:
        'Sets the steps for the currently authenticated player towards unlocking an achievement. If the steps parameter is less than the current number of steps that the player already gained for the achievement, the achievement is not modified.',
      operationId: 'games.achievements.setStepsAtLeast',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AchievementSetStepsAtLeastResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['achievements'],
    }),
    validator('param', type({ achievementId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        steps: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/achievements/:achievementId/unlock',
    describeRoute({
      description: 'Unlocks this achievement for the currently authenticated player.',
      operationId: 'games.achievements.unlock',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchievementUnlockResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['achievements'],
    }),
    validator('param', type({ achievementId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/applications/getEndPoint',
    describeRoute({
      description: 'Returns a URL for the requested end point type.',
      operationId: 'games.applications.getEndPoint',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndPointSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['applications'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'applicationId?': 'string',
        'endPointType?': "'END_POINT_TYPE_UNSPECIFIED' | 'PROFILE_CREATION' | 'PROFILE_SETTINGS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/applications/played',
    describeRoute({
      description: 'Indicate that the currently authenticated user is playing your application.',
      operationId: 'games.applications.played',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['applications'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/applications/:applicationId',
    describeRoute({
      description:
        'Retrieves the metadata of the application with the given ID. If the requested application is not available for the specified `platformType`, the returned response will not include any instance data.',
      operationId: 'games.applications.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['applications'],
    }),
    validator('param', type({ applicationId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'platformType?': "'PLATFORM_TYPE_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'WEB_APP'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/applications/:applicationId/verify',
    describeRoute({
      description:
        'Verifies the auth token provided with this request is for the application with the specified ID, and returns the ID of the player it was granted for.',
      operationId: 'games.applications.verify',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationVerifyResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['applications'],
    }),
    validator('param', type({ applicationId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/eventDefinitions',
    describeRoute({
      description: 'Returns a list of the event definitions in this application.',
      operationId: 'games.events.listDefinitions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventDefinitionListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['events'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/events',
    describeRoute({
      description:
        'Returns a list showing the current progress on events in this application for the currently authenticated user.',
      operationId: 'games.events.listByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerEventListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['events'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/events',
    describeRoute({
      description:
        'Records a batch of changes to the number of times events have occurred for the currently authenticated user of this application.',
      operationId: 'games.events.record',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventUpdateResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['events'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
      }),
    ),
    validator('json', EventRecordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/leaderboards',
    describeRoute({
      description: 'Lists all the leaderboard metadata for your application.',
      operationId: 'games.leaderboards.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaderboardListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['leaderboards'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/leaderboards/scores',
    describeRoute({
      description: 'Submits multiple scores to leaderboards.',
      operationId: 'games.scores.submitMultiple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerScoreListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['scores'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
      }),
    ),
    validator('json', PlayerScoreSubmissionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/leaderboards/:leaderboardId',
    describeRoute({
      description: 'Retrieves the metadata of the leaderboard with the given ID.',
      operationId: 'games.leaderboards.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaderboardSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['leaderboards'],
    }),
    validator('param', type({ leaderboardId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1/leaderboards/:leaderboardId/scores',
    describeRoute({
      description: 'Submits a score to the specified leaderboard.',
      operationId: 'games.scores.submit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerScoreResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['scores'],
    }),
    validator('param', type({ leaderboardId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        score: 'string',
        'language?': 'string',
        'scoreTag?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/leaderboards/:leaderboardId/scores/:collection',
    describeRoute({
      description: 'Lists the scores in a leaderboard, starting from the top.',
      operationId: 'games.scores.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaderboardScoresSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['scores'],
    }),
    validator(
      'param',
      type({
        leaderboardId: 'string',
        collection: "'SCORE_COLLECTION_UNSPECIFIED' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
      }),
    ),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        timeSpan: "'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'",
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/leaderboards/:leaderboardId/window/:collection',
    describeRoute({
      description: "Lists the scores in a leaderboard around (and including) a player's score.",
      operationId: 'games.scores.listWindow',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaderboardScoresSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['scores'],
    }),
    validator(
      'param',
      type({
        leaderboardId: 'string',
        collection: "'SCORE_COLLECTION_UNSPECIFIED' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
      }),
    ),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        timeSpan: "'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'",
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'resultsAbove?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'returnTopIfAbsent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/metagameConfig',
    describeRoute({
      description: 'Return the metagame configuration data for the calling application.',
      operationId: 'games.metagame.getMetagameConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetagameConfigSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['metagame'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/players/me/multipleApplicationPlayerIds',
    describeRoute({
      description:
        'Get the application player ids for the currently authenticated player across all requested games by the same developer as the calling application. This will only return ids for players that actually have an id (scoped or otherwise) with that game.',
      operationId: 'games.players.getMultipleApplicationPlayerIds',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetMultipleApplicationPlayerIdsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['players'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'applicationIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/players/me/players/:collection',
    describeRoute({
      description: 'Get the collection of players for the currently authenticated user.',
      operationId: 'games.players.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['players'],
    }),
    validator('param', type({ collection: "'CONNECTED' | 'VISIBLE' | 'FRIENDS_ALL'" })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/players/me/scopedIds',
    describeRoute({
      description: 'Retrieves scoped player identifiers for currently authenticated user.',
      operationId: 'games.players.getScopedPlayerIds',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScopedPlayerIdsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['players'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/players/:playerId',
    describeRoute({
      description:
        'Retrieves the Player resource with the given ID. To retrieve the player for the currently authenticated user, set `playerId` to `me`.',
      operationId: 'games.players.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['players'],
    }),
    validator('param', type({ playerId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'playerIdConsistencyToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/players/:playerId/achievements',
    describeRoute({
      description:
        "Lists the progress for all your application's achievements for the currently authenticated player.",
      operationId: 'games.achievements.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PlayerAchievementListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['achievements'],
    }),
    validator('param', type({ playerId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'state?': "'ALL' | 'HIDDEN' | 'REVEALED' | 'UNLOCKED'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/players/:playerId/categories/:collection',
    describeRoute({
      description:
        'List play data aggregated per category for the player corresponding to `playerId`.',
      operationId: 'games.metagame.listCategoriesByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategoryListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['metagame'],
    }),
    validator(
      'param',
      type({ playerId: 'string', collection: "'COLLECTION_UNSPECIFIED' | 'ALL'" }),
    ),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/players/:playerId/leaderboards/:leaderboardId/scores/:timeSpan',
    describeRoute({
      description:
        "Get high scores, and optionally ranks, in leaderboards for the currently authenticated player. For a specific time span, `leaderboardId` can be set to `ALL` to retrieve data for all leaderboards in a given time span. `NOTE: You cannot ask for 'ALL' leaderboards and 'ALL' timeSpans in the same request; only one parameter may be set to 'ALL'.",
      operationId: 'games.scores.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PlayerLeaderboardScoreListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['scores'],
    }),
    validator(
      'param',
      type({
        playerId: 'string',
        leaderboardId: 'string',
        timeSpan: "'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'",
      }),
    ),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'includeRankType?':
          "'INCLUDE_RANK_TYPE_UNSPECIFIED' | 'ALL' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/players/:playerId/snapshots',
    describeRoute({
      description:
        'Retrieves a list of snapshots created by your application for the player corresponding to the player ID.',
      operationId: 'games.snapshots.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SnapshotListResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['snapshots'],
    }),
    validator('param', type({ playerId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/revisions/check',
    describeRoute({
      description: 'Checks whether the games client is out of date.',
      operationId: 'games.revisions.check',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RevisionCheckResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['revisions'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        clientRevision: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/snapshots/:snapshotId',
    describeRoute({
      description: 'Retrieves the metadata for a given snapshot ID.',
      operationId: 'games.snapshots.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SnapshotSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['snapshots'],
    }),
    validator('param', type({ snapshotId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'language?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1/stats',
    describeRoute({
      description:
        'Returns engagement and spend statistics in this application for the currently authenticated user.',
      operationId: 'games.stats.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['stats'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AchievementConfigurationSchema,
  AchievementConfigurationListResponseSchema,
  LeaderboardConfigurationSchema,
  LeaderboardConfigurationListResponseSchema,
} from '../components'

export const gamesHandler = new Hono()
  .get(
    '/games/v1configuration/achievements/:achievementId',
    describeRoute({
      description: 'Retrieves the metadata of the achievement configuration with the given ID.',
      operationId: 'gamesConfiguration.achievementConfigurations.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchievementConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['achievementConfigurations'],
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
  .put(
    '/games/v1configuration/achievements/:achievementId',
    describeRoute({
      description: 'Update the metadata of the achievement configuration with the given ID.',
      operationId: 'gamesConfiguration.achievementConfigurations.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchievementConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['achievementConfigurations'],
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
    validator('json', AchievementConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/games/v1configuration/achievements/:achievementId',
    describeRoute({
      description: 'Delete the achievement configuration with the given ID.',
      operationId: 'gamesConfiguration.achievementConfigurations.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['achievementConfigurations'],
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
  .get(
    '/games/v1configuration/applications/:applicationId/achievements',
    describeRoute({
      description: 'Returns a list of the achievement configurations in this application.',
      operationId: 'gamesConfiguration.achievementConfigurations.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AchievementConfigurationListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['achievementConfigurations'],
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
    '/games/v1configuration/applications/:applicationId/achievements',
    describeRoute({
      description: 'Insert a new achievement configuration in this application.',
      operationId: 'gamesConfiguration.achievementConfigurations.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchievementConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['achievementConfigurations'],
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
    validator('json', AchievementConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1configuration/applications/:applicationId/leaderboards',
    describeRoute({
      description: 'Returns a list of the leaderboard configurations in this application.',
      operationId: 'gamesConfiguration.leaderboardConfigurations.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LeaderboardConfigurationListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['leaderboardConfigurations'],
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
    '/games/v1configuration/applications/:applicationId/leaderboards',
    describeRoute({
      description: 'Insert a new leaderboard configuration in this application.',
      operationId: 'gamesConfiguration.leaderboardConfigurations.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaderboardConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['leaderboardConfigurations'],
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
    validator('json', LeaderboardConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1configuration/leaderboards/:leaderboardId',
    describeRoute({
      description: 'Retrieves the metadata of the leaderboard configuration with the given ID.',
      operationId: 'gamesConfiguration.leaderboardConfigurations.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaderboardConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['leaderboardConfigurations'],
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/games/v1configuration/leaderboards/:leaderboardId',
    describeRoute({
      description: 'Update the metadata of the leaderboard configuration with the given ID.',
      operationId: 'gamesConfiguration.leaderboardConfigurations.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeaderboardConfigurationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['leaderboardConfigurations'],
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
      }),
    ),
    validator('json', LeaderboardConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/games/v1configuration/leaderboards/:leaderboardId',
    describeRoute({
      description: 'Delete the leaderboard configuration with the given ID.',
      operationId: 'gamesConfiguration.leaderboardConfigurations.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
      tags: ['leaderboardConfigurations'],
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

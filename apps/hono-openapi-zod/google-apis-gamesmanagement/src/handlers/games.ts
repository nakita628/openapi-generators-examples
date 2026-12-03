import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AchievementResetAllResponseSchema,
  AchievementResetMultipleForAllRequestSchema,
  AchievementResetResponseSchema,
  EventsResetMultipleForAllRequestSchema,
  HiddenPlayerListSchema,
  PlayerScoreResetAllResponseSchema,
  PlayerScoreResetResponseSchema,
  ScoresResetMultipleForAllRequestSchema,
} from '../components'

export const gamesHandler = new Hono()
  .post(
    '/games/v1management/achievements/reset',
    describeRoute({
      description:
        'Resets all achievements for the currently authenticated player for your application. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.achievements.resetAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchievementResetAllResponseSchema) } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/achievements/resetAllForAllPlayers',
    describeRoute({
      description:
        'Resets all draft achievements for all players. This method is only available to user accounts for your developer console.',
      operationId: 'gamesManagement.achievements.resetAllForAllPlayers',
      responses: { '200': { description: 'Successful response' } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/achievements/resetMultipleForAllPlayers',
    describeRoute({
      description:
        'Resets achievements with the given IDs for all players. This method is only available to user accounts for your developer console. Only draft achievements may be reset.',
      operationId: 'gamesManagement.achievements.resetMultipleForAllPlayers',
      responses: { '200': { description: 'Successful response' } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AchievementResetMultipleForAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/achievements/:achievementId/reset',
    describeRoute({
      description:
        'Resets the achievement with the given ID for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.achievements.reset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchievementResetResponseSchema) } },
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
    validator('param', z.object({ achievementId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/achievements/:achievementId/resetForAllPlayers',
    describeRoute({
      description:
        'Resets the achievement with the given ID for all players. This method is only available to user accounts for your developer console. Only draft achievements can be reset.',
      operationId: 'gamesManagement.achievements.resetForAllPlayers',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['achievements'],
    }),
    validator('param', z.object({ achievementId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/v1management/applications/:applicationId/players/hidden',
    describeRoute({
      description:
        'Get the list of players hidden from the given application. This method is only available to user accounts for your developer console.',
      operationId: 'gamesManagement.applications.listHidden',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HiddenPlayerListSchema) } },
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
    validator('param', z.object({ applicationId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/applications/:applicationId/players/hidden/:playerId',
    describeRoute({
      description:
        "Hide the given player's leaderboard scores from the given application. This method is only available to user accounts for your developer console.",
      operationId: 'gamesManagement.players.hide',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['players'],
    }),
    validator('param', z.object({ applicationId: z.string(), playerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/games/v1management/applications/:applicationId/players/hidden/:playerId',
    describeRoute({
      description:
        "Unhide the given player's leaderboard scores from the given application. This method is only available to user accounts for your developer console.",
      operationId: 'gamesManagement.players.unhide',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['players'],
    }),
    validator('param', z.object({ applicationId: z.string(), playerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/events/reset',
    describeRoute({
      description:
        'Resets all player progress on all events for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.events.resetAll',
      responses: { '200': { description: 'Successful response' } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/events/resetAllForAllPlayers',
    describeRoute({
      description:
        'Resets all draft events for all players. This method is only available to user accounts for your developer console.',
      operationId: 'gamesManagement.events.resetAllForAllPlayers',
      responses: { '200': { description: 'Successful response' } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/events/resetMultipleForAllPlayers',
    describeRoute({
      description:
        'Resets events with the given IDs for all players. This method is only available to user accounts for your developer console. Only draft events may be reset.',
      operationId: 'gamesManagement.events.resetMultipleForAllPlayers',
      responses: { '200': { description: 'Successful response' } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', EventsResetMultipleForAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/events/:eventId/reset',
    describeRoute({
      description:
        'Resets all player progress on the event with the given ID for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.events.reset',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ eventId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/events/:eventId/resetForAllPlayers',
    describeRoute({
      description:
        'Resets the event with the given ID for all players. This method is only available to user accounts for your developer console. Only draft events can be reset.',
      operationId: 'gamesManagement.events.resetForAllPlayers',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ eventId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/leaderboards/:leaderboardId/scores/reset',
    describeRoute({
      description:
        'Resets scores for the leaderboard with the given ID for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.scores.reset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerScoreResetResponseSchema) } },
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
    validator('param', z.object({ leaderboardId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/leaderboards/:leaderboardId/scores/resetForAllPlayers',
    describeRoute({
      description:
        'Resets scores for the leaderboard with the given ID for all players. This method is only available to user accounts for your developer console. Only draft leaderboards can be reset.',
      operationId: 'gamesManagement.scores.resetForAllPlayers',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
      tags: ['scores'],
    }),
    validator('param', z.object({ leaderboardId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/scores/reset',
    describeRoute({
      description:
        'Resets all scores for all leaderboards for the currently authenticated players. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.scores.resetAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayerScoreResetAllResponseSchema) } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/scores/resetAllForAllPlayers',
    describeRoute({
      description:
        'Resets scores for all draft leaderboards for all players. This method is only available to user accounts for your developer console.',
      operationId: 'gamesManagement.scores.resetAllForAllPlayers',
      responses: { '200': { description: 'Successful response' } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/games/v1management/scores/resetMultipleForAllPlayers',
    describeRoute({
      description:
        'Resets scores for the leaderboards with the given IDs for all players. This method is only available to user accounts for your developer console. Only draft leaderboards may be reset.',
      operationId: 'gamesManagement.scores.resetMultipleForAllPlayers',
      responses: { '200': { description: 'Successful response' } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ScoresResetMultipleForAllRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

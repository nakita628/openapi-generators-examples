import { Elysia, t } from 'elysia'
import {
  CidrBlockAndDescriptionSchema,
  CursorSchema,
  DatabaseStatusSchema,
  ErrorSchema,
  MaxmemoryPolicySchema,
  OwnerSchema,
  PersistenceModeSchema,
  RedisSchema,
  RedisConnectionInfoSchema,
  RedisDetailSchema,
  RedisOptionsSchema,
  RedisPATCHInputSchema,
  RedisPOSTInputSchema,
  RedisPlanSchema,
  RedisWithCursorSchema,
  RegionSchema,
} from '../../components/schemas'
import { RedisModel } from './model'

export const redis = new Elysia()
  .model({
    CidrBlockAndDescription: CidrBlockAndDescriptionSchema,
    Cursor: CursorSchema,
    DatabaseStatus: DatabaseStatusSchema,
    Error: ErrorSchema,
    MaxmemoryPolicy: MaxmemoryPolicySchema,
    Owner: OwnerSchema,
    PersistenceMode: PersistenceModeSchema,
    Redis: RedisSchema,
    RedisConnectionInfo: RedisConnectionInfoSchema,
    RedisDetail: RedisDetailSchema,
    RedisOptions: RedisOptionsSchema,
    RedisPATCHInput: RedisPATCHInputSchema,
    RedisPOSTInput: RedisPOSTInputSchema,
    RedisPlan: RedisPlanSchema,
    RedisWithCursor: RedisWithCursorSchema,
    Region: RegionSchema,
  })
  .get('/redis', ({ query }) => { throw new Error('Not implemented') }, {
    query: RedisModel.listRedisQuery,
    response: {
      200: RedisModel.listRedisResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Redis (Deprecated)'],
      summary: 'List Redis instances',
      description:
        'List Redis instances matching the provided filters. If no filters are provided, all Redis instances are returned.\nThis API is deprecated in favor of the Key Value API.\n',
      operationId: 'list-redis',
    },
  })
  .post('/redis', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RedisPOSTInput',
    response: {
      201: 'RedisDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Redis (Deprecated)'],
      summary: 'Create Redis instance',
      description:
        'Create a new Redis instance. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'create-redis',
    },
  })
  .get('/redis/:redisId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RedisModel.retrieveRedisParams,
    response: {
      200: 'RedisDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Redis (Deprecated)'],
      summary: 'Retrieve Redis instance',
      description:
        'Retrieve a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'retrieve-redis',
    },
  })
  .delete('/redis/:redisId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RedisModel.deleteRedisParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Redis (Deprecated)'],
      summary: 'Delete Redis instance',
      description:
        'Delete a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'delete-redis',
    },
  })
  .patch('/redis/:redisId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RedisModel.updateRedisParams,
    body: 'RedisPATCHInput',
    response: {
      200: 'RedisDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Redis (Deprecated)'],
      summary: 'Update Redis instance',
      description:
        'Update a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'update-redis',
    },
  })
  .get('/redis/:redisId/connection-info', ({ params }) => { throw new Error('Not implemented') }, {
    params: RedisModel.retrieveRedisConnectionInfoParams,
    response: {
      200: 'RedisConnectionInfo',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Redis (Deprecated)'],
      summary: 'Retrieve Redis connection info',
      description:
        'Retrieve connection info for a Redis instance by ID. Connection info includes sensitive information.\nThis API is deprecated in favor of the Key Value API.\n',
      operationId: 'retrieve-redis-connection-info',
    },
  })
  .post('/redis/:redisId/suspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: RedisModel.suspendRedisParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Redis (Deprecated)'],
      summary: 'Suspend Redis instance',
      description:
        'Suspend a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'suspend-redis',
    },
  })
  .post('/redis/:redisId/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: RedisModel.resumeRedisParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Redis (Deprecated)'],
      summary: 'Resume Redis instance',
      description:
        'Resume a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'resume-redis',
    },
  })

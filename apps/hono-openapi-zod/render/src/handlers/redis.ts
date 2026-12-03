import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RegionSchema,
  RedisPOSTInputSchema,
  RedisPATCHInputSchema,
  RedisWithCursorSchema,
  RedisDetailSchema,
  RedisConnectionInfoSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _409ConflictResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const redisHandler = new Hono()
  .get(
    '/redis',
    describeRoute({
      tags: ['Redis (Deprecated)'],
      summary: 'List Redis instances',
      deprecated: true,
      description:
        'List Redis instances matching the provided filters. If no filters are provided, all Redis instances are returned.\nThis API is deprecated in favor of the Key Value API.\n',
      operationId: 'list-redis',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(RedisWithCursorSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionSchema),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redis',
    describeRoute({
      tags: ['Redis (Deprecated)'],
      summary: 'Create Redis instance',
      deprecated: true,
      description:
        'Create a new Redis instance. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'create-redis',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(RedisDetailSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', RedisPOSTInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/redis/:redisId',
    describeRoute({
      tags: ['Redis (Deprecated)'],
      summary: 'Retrieve Redis instance',
      deprecated: true,
      description:
        'Retrieve a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'retrieve-redis',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(RedisDetailSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/redis/:redisId',
    describeRoute({
      tags: ['Redis (Deprecated)'],
      summary: 'Delete Redis instance',
      deprecated: true,
      description:
        'Delete a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'delete-redis',
      responses: {
        '204': { description: 'Redis instance deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/redis/:redisId',
    describeRoute({
      tags: ['Redis (Deprecated)'],
      summary: 'Update Redis instance',
      deprecated: true,
      description:
        'Update a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'update-redis',
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(RedisDetailSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ redisId: z.string() })),
    validator('json', RedisPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/redis/:redisId/connection-info',
    describeRoute({
      tags: ['Redis (Deprecated)'],
      summary: 'Retrieve Redis connection info',
      deprecated: true,
      description:
        'Retrieve connection info for a Redis instance by ID. Connection info includes sensitive information.\nThis API is deprecated in favor of the Key Value API.\n',
      operationId: 'retrieve-redis-connection-info',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(RedisConnectionInfoSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redis/:redisId/suspend',
    describeRoute({
      tags: ['Redis (Deprecated)'],
      summary: 'Suspend Redis instance',
      deprecated: true,
      description:
        'Suspend a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'suspend-redis',
      responses: {
        '202': { description: 'Service suspended successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redis/:redisId/resume',
    describeRoute({
      tags: ['Redis (Deprecated)'],
      summary: 'Resume Redis instance',
      deprecated: true,
      description:
        'Resume a Redis instance by ID. This API is deprecated in favor of the Key Value API.\n',
      operationId: 'resume-redis',
      responses: {
        '202': { description: 'Service resumed successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

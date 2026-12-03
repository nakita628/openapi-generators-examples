import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(RedisWithCursorSchema)) } },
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
      v.object({
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RegionSchema),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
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
    validator('param', v.object({ redisId: v.string() })),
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
    validator('param', v.object({ redisId: v.string() })),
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
    validator('param', v.object({ redisId: v.string() })),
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
    validator('param', v.object({ redisId: v.string() })),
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
    validator('param', v.object({ redisId: v.string() })),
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
    validator('param', v.object({ redisId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

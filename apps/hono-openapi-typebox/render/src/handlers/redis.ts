import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RedisWithCursorSchema))),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.Array(Type.String())),
          region: Type.Optional(Type.Array(RegionSchema)),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          ownerId: Type.Optional(Type.Array(Type.String())),
          environmentId: Type.Optional(Type.Array(Type.String())),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RedisDetailSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', toStandardSchemaV1(RedisPOSTInputSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RedisDetailSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ redisId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ redisId: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RedisDetailSchema)) },
          },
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
    validator('param', toStandardSchemaV1(Type.Object({ redisId: Type.String() }))),
    validator('json', toStandardSchemaV1(RedisPATCHInputSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RedisConnectionInfoSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ redisId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ redisId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ redisId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RegionSchema,
  KeyValuePOSTInputSchema,
  KeyValuePATCHInputSchema,
  KeyValueWithCursorSchema,
  KeyValueDetailSchema,
  KeyValueConnectionInfoSchema,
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

export const keyValueHandler = new Hono()
  .get(
    '/key-value',
    describeRoute({
      tags: ['Key Value'],
      summary: 'List Key Value instances',
      description:
        'List Key Value instances matching the provided filters. If no filters are provided, all Key Value instances are returned.\n',
      operationId: 'list-key-value',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(KeyValueWithCursorSchema))),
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
    '/key-value',
    describeRoute({
      tags: ['Key Value'],
      summary: 'Create Key Value instance',
      description: 'Create a new Key Value instance.\n',
      operationId: 'create-key-value',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KeyValueDetailSchema)) },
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
    validator('json', toStandardSchemaV1(KeyValuePOSTInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/key-value/:redisId',
    describeRoute({
      tags: ['Key Value'],
      summary: 'Retrieve Key Value instance',
      description: 'Retrieve a Key Value instance by ID.\n',
      operationId: 'retrieve-key-value',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KeyValueDetailSchema)) },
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
    '/key-value/:redisId',
    describeRoute({
      tags: ['Key Value'],
      summary: 'Delete Key Value instance',
      description: 'Delete a Key Value instance by ID.\n',
      operationId: 'delete-key-value',
      responses: {
        '204': { description: 'Key Value instance deleted' },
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
    '/key-value/:redisId',
    describeRoute({
      tags: ['Key Value'],
      summary: 'Update Key Value instance',
      description:
        'Update a Key Value instance by ID. Note that changing your plan, max memory policy, or persistence mode will restart your Key Value instance.\n',
      operationId: 'update-key-value',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KeyValueDetailSchema)) },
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
    validator('json', toStandardSchemaV1(KeyValuePATCHInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/key-value/:redisId/connection-info',
    describeRoute({
      tags: ['Key Value'],
      summary: 'Retrieve Key Value connection info',
      description:
        'Retrieve connection info for a Key Value instance by ID. Connection info includes sensitive information.\n',
      operationId: 'retrieve-key-value-connection-info',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(KeyValueConnectionInfoSchema)),
            },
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
    '/key-value/:redisId/suspend',
    describeRoute({
      summary: 'Suspend Key Value instance',
      description: 'Suspend a Key Value instance by ID.\n',
      operationId: 'suspend-key-value',
      tags: ['Key Value'],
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
    '/key-value/:redisId/resume',
    describeRoute({
      summary: 'Resume Key Value instance',
      description: 'Resume a Key Value instance by ID.\n',
      operationId: 'resume-key-value',
      tags: ['Key Value'],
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

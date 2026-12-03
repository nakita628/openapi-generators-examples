import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorResponseSchema,
  DestinationHTTPMethodSchema,
  DestinationAuthMethodConfigSchema,
  DestinationSchema,
  DestinationPaginatedResultSchema,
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

export const destinationsHandler = new Hono()
  .get(
    '/destinations',
    describeRoute({
      operationId: 'getDestinations',
      summary: 'Get destinations',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'List of destinations',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DestinationPaginatedResultSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Type.Union(
              [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
              { description: 'Filter by destination IDs' },
            ),
          ),
          name: Type.Optional(
            Type.Union(
              [
                Type.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }),
                Type.Object(
                  {
                    gt: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    gte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    le: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    lte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    any: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Array(Type.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 })),
              ],
              { description: 'The destination name' },
            ),
          ),
          disabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          disabled_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                Type.Object(
                  {
                    gt: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    gte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    le: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    lte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    any: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ],
              { description: 'Date the destination was disabled' },
            ),
          ),
          url: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String())], {
              description: 'HTTP endpoint of the destination',
            }),
          ),
          cli_path: Type.Optional(
            Type.Union(
              [
                Type.String({ maxLength: 255 }),
                Type.Object(
                  {
                    any: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    all: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Array(Type.String({ maxLength: 255 })),
              ],
              { description: 'Path for the CLI destination' },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('created_at'),
                Type.Array(Type.Literal('created_at'), { minItems: 2, maxItems: 2 }),
              ],
              { description: 'Sort key(s)' },
            ),
          ),
          dir: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
                Type.Array(Type.Union([Type.Literal('asc'), Type.Literal('desc')]), {
                  minItems: 2,
                  maxItems: 2,
                }),
              ],
              { description: 'Sort direction(s)' },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 255,
                () => 'must be <= 255',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations',
    describeRoute({
      operationId: 'upsertDestination',
      summary: 'Update or create a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DestinationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'Name for the destination',
            }),
            description: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 500, description: 'Description for the destination' }),
                Type.Null(),
              ]),
            ),
            url: Type.Optional(
              Type.Union([
                Type.String({ description: 'Endpoint of the destination' }),
                Type.Null(),
              ]),
            ),
            cli_path: Type.Optional(
              Type.Union([
                Type.String({ description: 'Path for the CLI destination' }),
                Type.Null(),
              ]),
            ),
            rate_limit: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                }),
                Type.Null(),
              ]),
            ),
            rate_limit_period: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('second'),
                    Type.Literal('minute'),
                    Type.Literal('hour'),
                    Type.Literal('concurrent'),
                  ],
                  {
                    description:
                      'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            http_method: Type.Optional(DestinationHTTPMethodSchema),
            auth_method: Type.Optional(DestinationAuthMethodConfigSchema),
            path_forwarding_disabled: Type.Optional(Type.Boolean()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/destinations',
    describeRoute({
      operationId: 'createDestination',
      summary: 'Create a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DestinationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'Name for the destination',
            }),
            description: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 500, description: 'Description for the destination' }),
                Type.Null(),
              ]),
            ),
            url: Type.Optional(
              Type.Union([
                Type.String({ description: 'Endpoint of the destination' }),
                Type.Null(),
              ]),
            ),
            cli_path: Type.Optional(
              Type.Union([
                Type.String({ description: 'Path for the CLI destination' }),
                Type.Null(),
              ]),
            ),
            rate_limit: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                }),
                Type.Null(),
              ]),
            ),
            rate_limit_period: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('second'),
                    Type.Literal('minute'),
                    Type.Literal('hour'),
                    Type.Literal('concurrent'),
                  ],
                  {
                    description:
                      'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            http_method: Type.Optional(DestinationHTTPMethodSchema),
            auth_method: Type.Optional(DestinationAuthMethodConfigSchema),
            path_forwarding_disabled: Type.Optional(Type.Boolean()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/destinations/:id',
    describeRoute({
      operationId: 'getDestination',
      summary: 'Get a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DestinationSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '410': {
          description: 'Gone',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Destination ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations/:id',
    describeRoute({
      operationId: 'updateDestination',
      summary: 'Update a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DestinationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Destination ID' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                pattern: '^[A-z0-9-_]+$',
                maxLength: 155,
                description: 'Name for the destination',
              }),
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 500, description: 'Description for the destination' }),
                Type.Null(),
              ]),
            ),
            url: Type.Optional(
              Type.Union([
                Type.String({ description: 'Endpoint of the destination' }),
                Type.Null(),
              ]),
            ),
            cli_path: Type.Optional(
              Type.Union([
                Type.String({ description: 'Path for the CLI destination' }),
                Type.Null(),
              ]),
            ),
            rate_limit: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                }),
                Type.Null(),
              ]),
            ),
            rate_limit_period: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('second'),
                    Type.Literal('minute'),
                    Type.Literal('hour'),
                    Type.Literal('concurrent'),
                  ],
                  {
                    description:
                      'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            http_method: Type.Optional(DestinationHTTPMethodSchema),
            auth_method: Type.Optional(DestinationAuthMethodConfigSchema),
            path_forwarding_disabled: Type.Optional(Type.Boolean()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/destinations/:id',
    describeRoute({
      operationId: 'deleteDestination',
      summary: 'Delete a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { id: Type.String({ description: 'ID of the destination' }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations/:id/disable',
    describeRoute({
      operationId: 'disableDestination',
      summary: 'Disable a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DestinationSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Destination ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations/:id/archive',
    describeRoute({
      operationId: 'disableDestination_archive',
      summary: 'Disable a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DestinationSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Destination ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations/:id/enable',
    describeRoute({
      operationId: 'enableDestination',
      summary: 'Enable a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DestinationSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Destination ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations/:id/unarchive',
    describeRoute({
      operationId: 'enableDestination_unarchive',
      summary: 'Enable a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DestinationSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Destination ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

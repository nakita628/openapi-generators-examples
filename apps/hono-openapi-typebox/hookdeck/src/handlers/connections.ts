import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorResponseSchema,
  DestinationHTTPMethodSchema,
  DestinationAuthMethodConfigSchema,
  VerificationConfigSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  RuleSchema,
  ConnectionSchema,
  ConnectionPaginatedResultSchema,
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

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    describeRoute({
      operationId: 'getConnections',
      summary: 'Get connections',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'List of connections',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionPaginatedResultSchema)),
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
              { description: 'Filter by connection IDs' },
            ),
          ),
          name: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }),
                  Type.Null(),
                ]),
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
                Type.Array(
                  Type.Union([
                    Type.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }),
                    Type.Null(),
                  ]),
                ),
              ],
              { description: 'Filter by connection name' },
            ),
          ),
          destination_id: Type.Optional(
            Type.Union(
              [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
              { description: 'Filter by associated destination IDs' },
            ),
          ),
          source_id: Type.Optional(
            Type.Union(
              [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
              { description: 'Filter by associated source IDs' },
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
              { description: 'Date the connection was disabled' },
            ),
          ),
          full_name: Type.Optional(
            Type.String({
              pattern: '^[a-z0-9-_>\\s]+$',
              maxLength: 155,
              description:
                'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
            }),
          ),
          paused_at: Type.Optional(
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
              { description: 'Date the connection was paused' },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.Literal('created_at'),
                  Type.Literal('updated_at'),
                  Type.Literal('sources.updated_at'),
                  Type.Literal('sources.created_at'),
                  Type.Literal('destinations.updated_at'),
                  Type.Literal('destinations.created_at'),
                ]),
                Type.Array(
                  Type.Union([
                    Type.Literal('created_at'),
                    Type.Literal('updated_at'),
                    Type.Literal('sources.updated_at'),
                    Type.Literal('sources.created_at'),
                    Type.Literal('destinations.updated_at'),
                    Type.Literal('destinations.created_at'),
                  ]),
                  { minItems: 2, maxItems: 2 },
                ),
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
    '/connections',
    describeRoute({
      operationId: 'upsertConnection',
      summary: 'Update or create a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
            name: Type.Optional(
              Type.Union([
                Type.String({
                  pattern: '^[A-z0-9-_]+$',
                  maxLength: 155,
                  description: 'A unique name of the connection for the source',
                }),
                Type.Null(),
              ]),
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 500, description: 'Description for the connection' }),
                Type.Null(),
              ]),
            ),
            destination_id: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'ID of a destination to bind to the connection',
                }),
                Type.Null(),
              ]),
            ),
            source_id: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'ID of a source to bind to the connection',
                }),
                Type.Null(),
              ]),
            ),
            destination: Type.Optional(
              Type.Object(
                {
                  name: Type.String({
                    pattern: '^[A-z0-9-_]+$',
                    maxLength: 155,
                    description: 'Name for the destination',
                  }),
                  description: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 500,
                        description: 'Description for the destination',
                      }),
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
                { additionalProperties: false, description: 'Destination input object' },
              ),
            ),
            source: Type.Optional(
              Type.Object(
                {
                  name: Type.String({
                    pattern: '^[A-z0-9-_]+$',
                    maxLength: 155,
                    description: 'A unique name for the source',
                  }),
                  description: Type.Optional(
                    Type.Union([
                      Type.String({ maxLength: 500, description: 'Description for the source' }),
                      Type.Null(),
                    ]),
                  ),
                  allowed_http_methods: Type.Optional(SourceAllowedHTTPMethodSchema),
                  custom_response: Type.Optional(SourceCustomResponseSchema),
                  verification: Type.Optional(VerificationConfigSchema),
                },
                { additionalProperties: false, description: 'Source input object' },
              ),
            ),
            rules: Type.Optional(Type.Array(RuleSchema)),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    describeRoute({
      operationId: 'createConnection',
      summary: 'Create a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
            name: Type.Optional(
              Type.Union([
                Type.String({
                  pattern: '^[A-z0-9-_]+$',
                  maxLength: 155,
                  description: 'A unique name of the connection for the source',
                }),
                Type.Null(),
              ]),
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 500, description: 'Description for the connection' }),
                Type.Null(),
              ]),
            ),
            destination_id: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'ID of a destination to bind to the connection',
                }),
                Type.Null(),
              ]),
            ),
            source_id: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'ID of a source to bind to the connection',
                }),
                Type.Null(),
              ]),
            ),
            destination: Type.Optional(
              Type.Object(
                {
                  name: Type.String({
                    pattern: '^[A-z0-9-_]+$',
                    maxLength: 155,
                    description: 'Name for the destination',
                  }),
                  description: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 500,
                        description: 'Description for the destination',
                      }),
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
                { additionalProperties: false, description: 'Destination input object' },
              ),
            ),
            source: Type.Optional(
              Type.Object(
                {
                  name: Type.String({
                    pattern: '^[A-z0-9-_]+$',
                    maxLength: 155,
                    description: 'A unique name for the source',
                  }),
                  description: Type.Optional(
                    Type.Union([
                      Type.String({ maxLength: 500, description: 'Description for the source' }),
                      Type.Null(),
                    ]),
                  ),
                  allowed_http_methods: Type.Optional(SourceAllowedHTTPMethodSchema),
                  custom_response: Type.Optional(SourceCustomResponseSchema),
                  verification: Type.Optional(VerificationConfigSchema),
                },
                { additionalProperties: false, description: 'Source input object' },
              ),
            ),
            rules: Type.Optional(Type.Array(RuleSchema)),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/count',
    describeRoute({
      operationId: 'countConnections',
      summary: 'Count connections',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'Count of connections',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { count: Type.Number({ description: 'Count of connections' }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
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
          destination_id: Type.Optional(
            Type.Union(
              [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
              { description: 'Filter by associated destination IDs' },
            ),
          ),
          source_id: Type.Optional(
            Type.Union(
              [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
              { description: 'Filter by associated source IDs' },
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
              { description: 'Date the connection was disabled' },
            ),
          ),
          paused_at: Type.Optional(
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
              { description: 'Date the connection was paused' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:id',
    describeRoute({
      operationId: 'getConnection',
      summary: 'Get a single connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Connection ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id',
    describeRoute({
      operationId: 'updateConnection',
      summary: 'Update a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Connection ID' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.Union([Type.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }), Type.Null()]),
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 500, description: 'Description for the connection' }),
                Type.Null(),
              ]),
            ),
            rules: Type.Optional(Type.Array(RuleSchema)),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:id',
    describeRoute({
      operationId: 'deleteConnection',
      summary: 'Delete a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { id: Type.String({ description: 'ID of the connection' }) },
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
    '/connections/:id/disable',
    describeRoute({
      operationId: 'disableConnection',
      summary: 'Disable a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Connection ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/archive',
    describeRoute({
      operationId: 'disableConnection_archive',
      summary: 'Disable a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Connection ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/enable',
    describeRoute({
      operationId: 'enableConnection',
      summary: 'Enable a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Connection ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/unarchive',
    describeRoute({
      operationId: 'enableConnection_unarchive',
      summary: 'Enable a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Connection ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/pause',
    describeRoute({
      operationId: 'pauseConnection',
      summary: 'Pause a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Connection ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id/unpause',
    describeRoute({
      operationId: 'unpauseConnection',
      summary: 'Unpause a connection',
      description: '',
      tags: ['Connections'],
      responses: {
        '200': {
          description: 'A single connection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Connection ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

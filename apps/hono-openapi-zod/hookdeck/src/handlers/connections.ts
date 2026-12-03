import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(ConnectionPaginatedResultSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'Filter by connection IDs' })
          .exactOptional(),
        name: z
          .union([
            z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^[A-z0-9-_]+$/)
                  .max(155)
                  .nullable(),
              ),
            ),
          ])
          .meta({ description: 'Filter by connection name' })
          .exactOptional(),
        destination_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'Filter by associated destination IDs' })
          .exactOptional(),
        source_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'Filter by associated source IDs' })
          .exactOptional(),
        disabled: z
          .stringbool()
          .meta({ description: 'Include disabled resources in the response' })
          .exactOptional(),
        disabled_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Date the connection was disabled' })
          .exactOptional(),
        full_name: z
          .string()
          .regex(/^[a-z0-9-_>\s]+$/)
          .max(155)
          .meta({
            description:
              'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
          })
          .exactOptional(),
        paused_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Date the connection was paused' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum([
              'created_at',
              'updated_at',
              'sources.updated_at',
              'sources.created_at',
              'destinations.updated_at',
              'destinations.created_at',
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'created_at',
                    'updated_at',
                    'sources.updated_at',
                    'sources.created_at',
                    'destinations.updated_at',
                    'destinations.created_at',
                  ]),
                )
                .length(2),
            ),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([
            z.enum(['asc', 'desc']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['asc', 'desc'])).length(2),
            ),
          ])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(255),
          )
          .meta({ description: 'Result set size' })
          .exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .nullable()
          .meta({ description: 'A unique name of the connection for the source' })
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .nullable()
          .meta({ description: 'Description for the connection' })
          .exactOptional(),
        destination_id: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'ID of a destination to bind to the connection' })
          .exactOptional(),
        source_id: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'ID of a source to bind to the connection' })
          .exactOptional(),
        destination: z
          .strictObject({
            name: z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .meta({ description: 'Name for the destination' }),
            description: z
              .string()
              .max(500)
              .nullable()
              .meta({ description: 'Description for the destination' })
              .exactOptional(),
            url: z
              .url()
              .nullable()
              .meta({ description: 'Endpoint of the destination' })
              .exactOptional(),
            cli_path: z
              .string()
              .nullable()
              .meta({ description: 'Path for the CLI destination' })
              .exactOptional(),
            rate_limit: z
              .int()
              .nullable()
              .meta({
                description:
                  'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
              })
              .exactOptional(),
            rate_limit_period: z
              .enum(['second', 'minute', 'hour', 'concurrent'])
              .nullable()
              .meta({
                description:
                  'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
              })
              .exactOptional(),
            http_method: DestinationHTTPMethodSchema.exactOptional(),
            auth_method: DestinationAuthMethodConfigSchema.exactOptional(),
            path_forwarding_disabled: z.boolean().exactOptional(),
          })
          .meta({ description: 'Destination input object' })
          .exactOptional(),
        source: z
          .strictObject({
            name: z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .meta({ description: 'A unique name for the source' }),
            description: z
              .string()
              .max(500)
              .nullable()
              .meta({ description: 'Description for the source' })
              .exactOptional(),
            allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
            custom_response: SourceCustomResponseSchema.exactOptional(),
            verification: VerificationConfigSchema.exactOptional(),
          })
          .meta({ description: 'Source input object' })
          .exactOptional(),
        rules: z.array(RuleSchema).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .nullable()
          .meta({ description: 'A unique name of the connection for the source' })
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .nullable()
          .meta({ description: 'Description for the connection' })
          .exactOptional(),
        destination_id: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'ID of a destination to bind to the connection' })
          .exactOptional(),
        source_id: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'ID of a source to bind to the connection' })
          .exactOptional(),
        destination: z
          .strictObject({
            name: z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .meta({ description: 'Name for the destination' }),
            description: z
              .string()
              .max(500)
              .nullable()
              .meta({ description: 'Description for the destination' })
              .exactOptional(),
            url: z
              .url()
              .nullable()
              .meta({ description: 'Endpoint of the destination' })
              .exactOptional(),
            cli_path: z
              .string()
              .nullable()
              .meta({ description: 'Path for the CLI destination' })
              .exactOptional(),
            rate_limit: z
              .int()
              .nullable()
              .meta({
                description:
                  'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
              })
              .exactOptional(),
            rate_limit_period: z
              .enum(['second', 'minute', 'hour', 'concurrent'])
              .nullable()
              .meta({
                description:
                  'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
              })
              .exactOptional(),
            http_method: DestinationHTTPMethodSchema.exactOptional(),
            auth_method: DestinationAuthMethodConfigSchema.exactOptional(),
            path_forwarding_disabled: z.boolean().exactOptional(),
          })
          .meta({ description: 'Destination input object' })
          .exactOptional(),
        source: z
          .strictObject({
            name: z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .meta({ description: 'A unique name for the source' }),
            description: z
              .string()
              .max(500)
              .nullable()
              .meta({ description: 'Description for the source' })
              .exactOptional(),
            allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
            custom_response: SourceCustomResponseSchema.exactOptional(),
            verification: VerificationConfigSchema.exactOptional(),
          })
          .meta({ description: 'Source input object' })
          .exactOptional(),
        rules: z.array(RuleSchema).exactOptional(),
      }),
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
                z.strictObject({
                  count: z.float32().meta({ description: 'Count of connections' }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        destination_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'Filter by associated destination IDs' })
          .exactOptional(),
        source_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'Filter by associated source IDs' })
          .exactOptional(),
        disabled: z
          .stringbool()
          .meta({ description: 'Include disabled resources in the response' })
          .exactOptional(),
        disabled_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Date the connection was disabled' })
          .exactOptional(),
        paused_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Date the connection was paused' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '410': {
          description: 'Gone',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Connection ID' }) })),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Connection ID' }) })),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .nullable()
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .nullable()
          .meta({ description: 'Description for the connection' })
          .exactOptional(),
        rules: z.array(RuleSchema).exactOptional(),
      }),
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
                z.strictObject({ id: z.string().meta({ description: 'ID of the connection' }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Connection ID' }) })),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Connection ID' }) })),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Connection ID' }) })),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Connection ID' }) })),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Connection ID' }) })),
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
          content: { 'application/json': { schema: resolver(ConnectionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Connection ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )

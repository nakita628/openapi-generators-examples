import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  APIErrorResponseSchema,
  DestinationHTTPMethodSchema,
  DestinationAuthMethodConfigSchema,
  DestinationSchema,
  DestinationPaginatedResultSchema,
} from '../components'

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
          content: { 'application/json': { schema: resolver(DestinationPaginatedResultSchema) } },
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
          .meta({ description: 'Filter by destination IDs' })
          .exactOptional(),
        name: z
          .union([
            z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155),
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
                  .max(155),
              ),
            ),
          ])
          .meta({ description: 'The destination name' })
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
          .meta({ description: 'Date the destination was disabled' })
          .exactOptional(),
        url: z
          .union([
            z.url(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.url()),
            ),
          ])
          .meta({ description: 'HTTP endpoint of the destination' })
          .exactOptional(),
        cli_path: z
          .union([
            z.string().max(255),
            z.strictObject({
              any: z.stringbool().exactOptional(),
              all: z.stringbool().exactOptional(),
            }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'Path for the CLI destination' })
          .exactOptional(),
        order_by: z
          .union([
            z.literal('created_at'),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('created_at')).length(2),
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
    '/destinations',
    describeRoute({
      operationId: 'upsertDestination',
      summary: 'Update or create a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: { 'application/json': { schema: resolver(DestinationSchema) } },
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
      }),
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
          content: { 'application/json': { schema: resolver(DestinationSchema) } },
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
      }),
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
          content: { 'application/json': { schema: resolver(DestinationSchema) } },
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
    validator('param', z.object({ id: z.string().meta({ description: 'Destination ID' }) })),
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
          content: { 'application/json': { schema: resolver(DestinationSchema) } },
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
    validator('param', z.object({ id: z.string().meta({ description: 'Destination ID' }) })),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'Name for the destination' })
          .exactOptional(),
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
      }),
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
                z.strictObject({ id: z.string().meta({ description: 'ID of the destination' }) }),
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
    '/destinations/:id/disable',
    describeRoute({
      operationId: 'disableDestination',
      summary: 'Disable a destination',
      description: '',
      tags: ['Destinations'],
      responses: {
        '200': {
          description: 'A single destination',
          content: { 'application/json': { schema: resolver(DestinationSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Destination ID' }) })),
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
          content: { 'application/json': { schema: resolver(DestinationSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Destination ID' }) })),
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
          content: { 'application/json': { schema: resolver(DestinationSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Destination ID' }) })),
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
          content: { 'application/json': { schema: resolver(DestinationSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Destination ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )

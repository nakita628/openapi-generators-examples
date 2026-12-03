import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  APIErrorResponseSchema,
  AttemptErrorCodesSchema,
  RawBodySchema,
  EventStatusSchema,
  EventPaginatedResultSchema,
  RequestRejectionCauseSchema,
  RequestSchema,
  RequestPaginatedResultSchema,
  RetryRequestSchema,
  IgnoredEventPaginatedResultSchema,
} from '../components'

export const requestsHandler = new Hono()
  .get(
    '/requests',
    describeRoute({
      operationId: 'getRequests',
      summary: 'Get requests',
      description: '',
      tags: ['Requests'],
      responses: {
        '200': {
          description: 'List of requests',
          content: { 'application/json': { schema: resolver(RequestPaginatedResultSchema) } },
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
            z.string().max(255).meta({ description: 'Request ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Request ID' })),
            ),
          ])
          .meta({ description: 'Filter by requests IDs' })
          .exactOptional(),
        status: z
          .enum(['accepted', 'rejected'])
          .meta({ description: 'Filter by status' })
          .exactOptional(),
        rejection_cause: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                RequestRejectionCauseSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(RequestRejectionCauseSchema),
                ),
              ])
              .nullable()
              .meta({ description: 'Filter by rejection cause' }),
          )
          .exactOptional(),
        source_id: z
          .union([
            z.string().max(255).meta({ description: 'Source ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Source ID' })),
            ),
          ])
          .meta({ description: 'Filter by source IDs' })
          .exactOptional(),
        verified: z
          .stringbool()
          .meta({ description: 'Filter by verification status' })
          .exactOptional(),
        search_term: z
          .string()
          .min(3)
          .meta({
            description:
              'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          })
          .exactOptional(),
        headers: z
          .union([z.string(), z.strictObject({})])
          .meta({ description: 'URL Encoded string of the JSON to match to the data headers' })
          .exactOptional(),
        body: z
          .union([z.string(), z.strictObject({})])
          .meta({ description: 'URL Encoded string of the JSON to match to the data body' })
          .exactOptional(),
        parsed_query: z
          .union([z.string(), z.strictObject({})])
          .meta({
            description:
              'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: 'URL Encoded string of the value to match partially to the path' })
          .exactOptional(),
        ignored_count: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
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
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
              ),
            ),
          ])
          .meta({ description: 'Filter by count of ignored events' })
          .exactOptional(),
        events_count: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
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
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
              ),
            ),
          ])
          .meta({ description: 'Filter by count of events' })
          .exactOptional(),
        ingested_at: z
          .union([
            z.iso.datetime({ offset: true }),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by event ingested date' })
          .exactOptional(),
        bulk_retry_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .exactOptional(),
        include: z.literal('data').exactOptional(),
        order_by: z
          .enum(['ingested_at', 'created_at'])
          .meta({ description: 'Sort key' })
          .exactOptional(),
        dir: z.enum(['asc', 'desc']).meta({ description: 'Sort direction' }).exactOptional(),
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
  .get(
    '/requests/:id',
    describeRoute({
      operationId: 'getRequest',
      summary: 'Get a request',
      description: '',
      tags: ['Requests'],
      responses: {
        '200': {
          description: 'A single request',
          content: { 'application/json': { schema: resolver(RequestSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Request ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/:id/raw_body',
    describeRoute({
      operationId: 'getRequestRawBody',
      summary: 'Get a request raw body data',
      description: '',
      tags: ['Requests'],
      responses: {
        '200': {
          description: 'A request raw body data',
          content: { 'application/json': { schema: resolver(RawBodySchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Request ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/:id/retry',
    describeRoute({
      operationId: 'retryRequest',
      summary: 'Retry a request',
      description: '',
      tags: ['Requests'],
      responses: {
        '200': {
          description: 'Retry request operation result',
          content: { 'application/json': { schema: resolver(RetryRequestSchema) } },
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
    validator('param', z.object({ id: z.string().meta({ description: 'Request ID' }) })),
    validator(
      'json',
      z.strictObject({
        webhook_ids: z
          .array(z.string().max(255).meta({ description: 'Webhook ID' }))
          .meta({
            description:
              'Subset of webhook_ids to re-run the event logic on. Useful to retry only specific ignored_events',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/:id/events',
    describeRoute({
      operationId: 'getRequestEvents',
      summary: 'Get request events',
      description: '',
      tags: ['Requests'],
      responses: {
        '200': {
          description: 'List of events',
          content: { 'application/json': { schema: resolver(EventPaginatedResultSchema) } },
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
    validator('param', z.object({ id: z.string().meta({ description: 'Request ID' }) })),
    validator(
      'query',
      z.object({
        id: z
          .union([
            z.string().max(255).meta({ description: 'Event ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Event ID' })),
            ),
          ])
          .meta({ description: 'Filter by event IDs' })
          .exactOptional(),
        status: z
          .union([
            EventStatusSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(EventStatusSchema),
            ),
          ])
          .meta({ description: 'Lifecyle status of the event' })
          .exactOptional(),
        webhook_id: z
          .union([
            z.string().max(255).meta({ description: 'Webhook ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Webhook ID' })),
            ),
          ])
          .meta({ description: 'Filter by webhook connection IDs' })
          .exactOptional(),
        destination_id: z
          .union([
            z.string().max(255).meta({ description: 'Destination ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Destination ID' })),
            ),
          ])
          .meta({ description: 'Filter by destination IDs' })
          .exactOptional(),
        source_id: z
          .union([
            z.string().max(255).meta({ description: 'Source ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Source ID' })),
            ),
          ])
          .meta({ description: 'Filter by source IDs' })
          .exactOptional(),
        attempts: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by number of attempts' })
          .exactOptional(),
        response_status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(200).max(600),
                ),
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
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(200).max(600),
                    ),
                  ),
                ),
              ])
              .nullable()
              .meta({ description: 'Filter by HTTP response status code' }),
          )
          .exactOptional(),
        successful_at: z
          .union([
            z.iso.datetime({ offset: true }),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .nullable()
          .meta({ description: 'Filter by `successful_at` date using a date operator' })
          .exactOptional(),
        created_at: z
          .union([
            z.iso.datetime({ offset: true }),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by `created_at` date using a date operator' })
          .exactOptional(),
        error_code: z
          .union([
            AttemptErrorCodesSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AttemptErrorCodesSchema),
            ),
          ])
          .meta({ description: 'Filter by error code code' })
          .exactOptional(),
        cli_id: z
          .union([
            z.string(),
            z.strictObject({
              any: z.stringbool().exactOptional(),
              all: z.stringbool().exactOptional(),
            }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .nullable()
          .meta({ description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.' })
          .exactOptional(),
        last_attempt_at: z
          .union([
            z.iso.datetime({ offset: true }),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .nullable()
          .meta({ description: 'Filter by `last_attempt_at` date using a date operator' })
          .exactOptional(),
        search_term: z
          .string()
          .min(3)
          .meta({
            description:
              'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          })
          .exactOptional(),
        headers: z
          .union([z.string(), z.strictObject({})])
          .meta({ description: 'URL Encoded string of the JSON to match to the data headers' })
          .exactOptional(),
        body: z
          .union([z.string(), z.strictObject({})])
          .meta({ description: 'URL Encoded string of the JSON to match to the data body' })
          .exactOptional(),
        parsed_query: z
          .union([z.string(), z.strictObject({})])
          .meta({
            description:
              'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: 'URL Encoded string of the value to match partially to the path' })
          .exactOptional(),
        cli_user_id: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .nullable()
          .exactOptional(),
        issue_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .exactOptional(),
        event_data_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .exactOptional(),
        bulk_retry_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .exactOptional(),
        include: z
          .literal('data')
          .meta({ description: 'Include the data object in the event model' })
          .exactOptional(),
        order_by: z
          .enum(['last_attempt_at', 'created_at'])
          .meta({ description: 'Sort key' })
          .exactOptional(),
        dir: z.enum(['asc', 'desc']).meta({ description: 'Sort direction' }).exactOptional(),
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
  .get(
    '/requests/:id/ignored_events',
    describeRoute({
      operationId: 'getRequestIgnoredEvents',
      summary: 'Get request ignored events',
      description: '',
      tags: ['Requests'],
      responses: {
        '200': {
          description: 'List of ignored events',
          content: { 'application/json': { schema: resolver(IgnoredEventPaginatedResultSchema) } },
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
    validator('param', z.object({ id: z.string().meta({ description: 'Request ID' }) })),
    validator(
      'query',
      z.object({
        id: z
          .union([
            z.string().max(255).meta({ description: 'Event ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Event ID' })),
            ),
          ])
          .meta({ description: 'Filter by ignored events IDs' })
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

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  APIErrorResponseSchema,
  VerificationConfigSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  SourceSchema,
  SourcePaginatedResultSchema,
} from '../components'

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    describeRoute({
      operationId: 'getSources',
      summary: 'Get sources',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'List of sources',
          content: { 'application/json': { schema: resolver(SourcePaginatedResultSchema) } },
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
          .meta({ description: 'Filter by source IDs' })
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
          .meta({ description: 'The source name' })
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
          .meta({ description: 'Date the source was disabled' })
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
    '/sources',
    describeRoute({
      operationId: 'upsertSource',
      summary: 'Update or create a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(SourceSchema) } },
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources',
    describeRoute({
      operationId: 'createSource',
      summary: 'Create a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(SourceSchema) } },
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:id',
    describeRoute({
      operationId: 'getSource',
      summary: 'Get a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(SourceSchema) } },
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
    validator('param', z.object({ id: z.string().meta({ description: 'Source ID' }) })),
    validator('query', z.object({ include: z.literal('verification.configs').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/:id',
    describeRoute({
      operationId: 'updateSource',
      summary: 'Update a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(SourceSchema) } },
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
    validator('param', z.object({ id: z.string().meta({ description: 'Source ID' }) })),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique name for the source' })
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .nullable()
          .meta({ description: 'Description for the source' })
          .exactOptional(),
        allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
        custom_response: SourceCustomResponseSchema.exactOptional(),
        verification: VerificationConfigSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/:id',
    describeRoute({
      operationId: 'deleteSource',
      summary: 'Delete a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({ id: z.string().meta({ description: 'ID of the source' }) }),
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
    '/sources/:id/disable',
    describeRoute({
      operationId: 'disableSource',
      summary: 'Disable a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(SourceSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Source ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/:id/archive',
    describeRoute({
      operationId: 'disableSource_archive',
      summary: 'Disable a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(SourceSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Source ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/:id/enable',
    describeRoute({
      operationId: 'enableSource',
      summary: 'Enable a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(SourceSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Source ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/:id/unarchive',
    describeRoute({
      operationId: 'enableSource_unarchive',
      summary: 'Enable a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(SourceSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Source ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )

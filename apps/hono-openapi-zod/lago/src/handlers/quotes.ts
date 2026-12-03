import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  QuotesPaginatedSchema,
  QuoteSchema,
  QuoteVersionsPaginatedSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const quotesHandler = new Hono()
  .get(
    '/quotes',
    describeRoute({
      tags: ['quotes'],
      summary: 'List all quotes',
      description:
        'This endpoint is used to list all existing quotes.\nQuotes are ordered by creation date, from the most recent to the oldest.\nThis is a premium feature.',
      operationId: 'findAllQuotes',
      responses: {
        '200': {
          description: 'Quotes',
          content: { 'application/json': { schema: resolver(QuotesPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['draft', 'approved', 'voided'])),
          )
          .exactOptional(),
        'order_type[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['subscription_creation', 'subscription_amendment', 'one_off'])),
          )
          .exactOptional(),
        'number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^QT-\d{4}-\d{4,}$/)),
          )
          .meta({ examples: [['QT-2026-0001', 'QT-2026-0002']] })
          .exactOptional(),
        'owner_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        'external_customer_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['external_id_1234']] })
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2026-01-01'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2026-12-31'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:lago_id',
    describeRoute({
      tags: ['quotes'],
      summary: 'Retrieve a quote',
      description:
        'This endpoint retrieves a specific quote, along with its owners and its current version.\nThis is a premium feature.',
      operationId: 'findQuote',
      responses: {
        '200': {
          description: 'Quote',
          content: { 'application/json': { schema: resolver(QuoteSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:lago_id/versions',
    describeRoute({
      tags: ['quotes'],
      summary: 'List all versions of a quote',
      description:
        'This endpoint is used to list all the versions of a specific quote, from the most recent to the oldest.\nThe `content` and `billing_items` of each version are omitted; retrieve a version to get them.\nThis is a premium feature.',
      operationId: 'findAllQuoteVersions',
      responses: {
        '200': {
          description: 'Quote versions',
          content: { 'application/json': { schema: resolver(QuoteVersionsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

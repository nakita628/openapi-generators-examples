import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'draft' | 'approved' | 'voided'").array(),
        ),
        'order_type[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'subscription_creation' | 'subscription_amendment' | 'one_off'").array(),
        ),
        'number[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^QT-\d{4}-\d{4,}$/)).array(),
        ),
        'owner_id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'external_customer_id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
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
    validator('param', type({ lago_id: 'string.uuid' })),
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
    validator('param', type({ lago_id: 'string.uuid' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

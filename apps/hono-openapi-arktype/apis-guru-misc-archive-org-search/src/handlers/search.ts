import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/v1/fields',
    describeRoute({
      description: 'Fields that can be requested',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(type(FieldSchema).array()) },
            'application/json': { schema: resolver(type(FieldSchema).array()) },
          },
          description: 'Fields that can be requested',
        },
      },
    }),
    validator('query', type({ 'callback?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/organic',
    describeRoute({
      description: 'Return relevance-based results from search queries\n',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(OrganicResultSchema) },
            'application/json': { schema: resolver(OrganicResultSchema) },
          },
          description: 'Organic Search API. Returns results in descending relevance order',
        },
        default: {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      type({
        'q?': 'string',
        'field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10 & number.integer <= 10000'),
        'total_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'callback?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/scrape',
    describeRoute({
      description: 'Scrape search results from Internet Archive, allowing a scrolling cursor\n',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(ScrapeResultSchema) },
            'application/json': { schema: resolver(ScrapeResultSchema) },
          },
          description: 'Scaping API',
        },
        default: {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      type({
        'q?': 'string',
        'field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'sort?': type('string')
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10 & number.integer <= 10000'),
        'cursor?': 'string',
        'total_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'callback?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

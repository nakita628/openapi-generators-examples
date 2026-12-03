import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SearchResultsSchema, ServiceErrorSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    description: 'Search the catalog of items and people.',
    operationId: 'search',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SearchResultsSchema) } },
        description: 'OK.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Bad request.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Not found.',
      },
      '415': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Internal server error.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Service error.',
      },
    },
    tags: ['content'],
  }),
  validator(
    'query',
    v.object({
      term: v.string(),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['tv', 'movies', 'people', 'other'])),
        ),
      ),
      group: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max_results: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(50),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      max_rating: v.optional(v.string()),
      device: v.optional(v.string(), 'web_browser'),
      sub: v.optional(v.string()),
      segments: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

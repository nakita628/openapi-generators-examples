import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceIdSchema,
  SearchSchema,
  ForbiddenResponse,
  UnauthorizedResponse,
} from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    description:
      "Search merchant's data to return resources such as customers, invoices, orders, transactions.\n",
    operationId: 'GetSearch',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(SearchSchema)) } },
        description: 'Results keyed by resource.',
        headers: {
          'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
          'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
          'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
          'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
          'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
          'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
    },
    summary: 'Search merchant data',
    tags: ['Search'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        sort: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        q: v.string(),
      }),
    ),
  ),
  validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
  (c) => { throw new Error('Not implemented') },
)

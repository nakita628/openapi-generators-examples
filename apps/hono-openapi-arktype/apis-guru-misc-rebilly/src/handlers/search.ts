import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type(SearchSchema).array()) } },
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
    type({
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
    }),
  ),
  validator('header', type({ 'organization-id?': ResourceIdSchema })),
  (c) => { throw new Error('Not implemented') },
)

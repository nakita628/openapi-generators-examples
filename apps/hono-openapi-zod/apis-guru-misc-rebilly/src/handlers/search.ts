import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(z.array(SearchSchema)) } },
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
    z.object({
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
    }),
  ),
  validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

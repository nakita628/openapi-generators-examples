import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MagazinesQueryOrderbySchema, SearchQuerySortSchema, MagazinesSchema } from '../components'

export const magazinesHandler = new Hono().get(
  '/magazines',
  describeRoute({
    tags: ['magazines'],
    operationId: 'getMagazines',
    responses: {
      '200': {
        description: 'Returns magazines collection',
        content: { 'application/json': { schema: resolver(MagazinesSchema) } },
      },
      '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
    },
  }),
  validator(
    'query',
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
      'order_by?': MagazinesQueryOrderbySchema,
      'sort?': SearchQuerySortSchema,
      'letter?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

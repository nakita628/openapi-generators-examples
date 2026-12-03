import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductionCompanySchema } from '../components'

export const networkHandler = new Hono().get(
  '/network/:networkId',
  describeRoute({
    summary: 'Get TV network details',
    description: 'Returns TV network details in a JSON object.',
    tags: ['tmdb'],
    responses: {
      '200': {
        description: 'TV network details',
        content: { 'application/json': { schema: resolver(ProductionCompanySchema) } },
      },
    },
  }),
  validator(
    'param',
    type({
      networkId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

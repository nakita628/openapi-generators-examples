import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductionCompanySchema } from '../components'

export const studioHandler = new Hono().get(
  '/studio/:studioId',
  describeRoute({
    summary: 'Get movie studio details',
    description: 'Returns movie studio details in a JSON object.',
    tags: ['tmdb'],
    responses: {
      '200': {
        description: 'Movie studio details',
        content: { 'application/json': { schema: resolver(ProductionCompanySchema) } },
      },
    },
  }),
  validator(
    'param',
    type({
      studioId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

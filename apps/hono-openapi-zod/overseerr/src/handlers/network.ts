import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      networkId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

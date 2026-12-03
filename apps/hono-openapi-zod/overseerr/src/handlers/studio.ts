import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      studioId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [2] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

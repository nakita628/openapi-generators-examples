import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      networkId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      studioId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

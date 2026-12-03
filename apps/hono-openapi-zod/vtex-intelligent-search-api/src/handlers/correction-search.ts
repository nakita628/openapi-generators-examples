import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CorrectionSchema } from '../components'

export const correctionSearchHandler = new Hono().get(
  '/correction_search',
  describeRoute({
    description: 'Tries to correct a misspelled term from the search.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CorrectionSchema) } },
        description: 'OK',
      },
    },
    summary: 'Get attempt of correction of a misspelled term',
    tags: ['Product List Page'],
  }),
  validator(
    'query',
    z.object({ query: z.string().exactOptional(), locale: z.string().nullable().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

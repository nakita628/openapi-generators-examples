import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const monitoringHandler = new Hono().get(
  '/monitoring',
  describeRoute({
    description: '',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'get performances stats on this instance',
    tags: ['Administration'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        period: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

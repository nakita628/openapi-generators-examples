import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const apodHandler = new Hono().get(
  '/apod',
  describeRoute({
    description: 'Returns the picture of the day',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(v.any())) } },
        description: 'successful operation',
      },
      '400': { description: 'Date must be between Jun 16, 1995 and Mar 28, 2019.' },
    },
    security: [{ api_key: [] }],
    summary: 'Returns images',
    tags: ['request tag'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        date: v.string(),
        hd: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

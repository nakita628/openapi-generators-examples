import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const lmHandler = new Hono().get(
  '/lm/family',
  sValidator(
    'query',
    v.partial(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })) })),
  ),
  sValidator(
    'header',
    v.partial(
      v.object({
        'ocp-apim-subscription-key': v.pipe(v.string(), v.metadata({ examples: ['{{apiKey}}'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

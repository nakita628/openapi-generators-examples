import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hypernymsHandler = new Hono().get(
  '/hypernyms',
  sValidator(
    'query',
    v.partial(
      v.object({
        family: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })),
        maxLevel: v.pipe(v.string(), v.metadata({ examples: ['{max_number_of_levels}'] })),
      }),
    ),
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

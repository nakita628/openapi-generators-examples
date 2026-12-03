import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sensesHandler = new Hono().get(
  '/senses',
  sValidator(
    'query',
    v.partial(
      v.object({
        language: v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] })),
        word: v.pipe(v.string(), v.metadata({ examples: ['{word}'] })),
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

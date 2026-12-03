import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inflectionsHandler = new Hono().get(
  '/inflections',
  sValidator(
    'query',
    v.partial(
      v.object({
        language: v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] })),
        lexeme: v.pipe(v.string(), v.metadata({ examples: ['{lexeme_id}'] })),
        family: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })),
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

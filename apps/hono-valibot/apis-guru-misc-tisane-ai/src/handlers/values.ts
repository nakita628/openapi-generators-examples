import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const valuesHandler = new Hono().get(
  '/values',
  sValidator(
    'query',
    v.partial(
      v.object({
        language: v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['{Grammar/Style/Semantics}'] })),
        description: v.pipe(v.string(), v.metadata({ examples: ['{feature_list_name}'] })),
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

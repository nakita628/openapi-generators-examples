import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hypernymsHandler = new Hono().get(
  '/hypernyms',
  tbValidator(
    'query',
    Type.Object({
      family: Type.Optional(Type.String({ examples: ['{family_id}'] })),
      maxLevel: Type.Optional(Type.String({ examples: ['{max_number_of_levels}'] })),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'ocp-apim-subscription-key': Type.Optional(Type.String({ examples: ['{{apiKey}}'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

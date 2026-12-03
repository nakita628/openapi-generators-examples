import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const inflectionsHandler = new Hono().get(
  '/inflections',
  tbValidator(
    'query',
    Type.Object({
      language: Type.Optional(Type.String({ examples: ['{language_code}'] })),
      lexeme: Type.Optional(Type.String({ examples: ['{lexeme_id}'] })),
      family: Type.Optional(Type.String({ examples: ['{family_id}'] })),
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

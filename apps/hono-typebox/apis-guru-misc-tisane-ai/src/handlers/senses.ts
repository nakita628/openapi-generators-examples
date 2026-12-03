import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sensesHandler = new Hono().get(
  '/senses',
  tbValidator(
    'query',
    Type.Object({
      language: Type.Optional(Type.String({ examples: ['{language_code}'] })),
      word: Type.Optional(Type.String({ examples: ['{word}'] })),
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

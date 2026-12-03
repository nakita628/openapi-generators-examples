import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const valuesHandler = new Hono().get(
  '/values',
  tbValidator(
    'query',
    Type.Object({
      language: Type.Optional(Type.String({ examples: ['{language_code}'] })),
      type: Type.Optional(Type.String({ examples: ['{Grammar/Style/Semantics}'] })),
      description: Type.Optional(Type.String({ examples: ['{feature_list_name}'] })),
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

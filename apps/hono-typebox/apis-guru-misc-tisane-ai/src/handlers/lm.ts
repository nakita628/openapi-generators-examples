import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const lmHandler = new Hono().get(
  '/lm/family',
  tbValidator(
    'query',
    Type.Object({ id: Type.Optional(Type.String({ examples: ['{family_id}'] })) }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'ocp-apim-subscription-key': Type.Optional(Type.String({ examples: ['{{apiKey}}'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

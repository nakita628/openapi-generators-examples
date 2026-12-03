import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const providerJsonHandler = new Hono().get(
  '/:provider.json',
  tbValidator(
    'param',
    Type.Object({
      provider: Type.String({ minLength: 1, maxLength: 255, examples: ['apis.guru'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

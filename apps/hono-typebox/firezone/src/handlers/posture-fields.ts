import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const postureFieldsHandler = new Hono().get(
  '/posture_fields',
  tbValidator(
    'query',
    Type.Object({
      provider: Type.Optional(
        Type.Union([
          Type.Literal('firezone'),
          Type.Literal('intune'),
          Type.Literal('iru'),
          Type.Literal('defender'),
          Type.Literal('santa'),
          Type.Literal('sentinelone'),
          Type.Literal('sophos'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

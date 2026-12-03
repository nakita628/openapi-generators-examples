import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const convertHandler = new Hono().get(
  '/convert',
  tbValidator(
    'query',
    Type.Object({
      'from-value': Type.String(),
      'from-type': Type.String(),
      'to-type': Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

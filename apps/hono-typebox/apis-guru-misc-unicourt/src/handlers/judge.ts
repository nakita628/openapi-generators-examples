import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const judgeHandler = new Hono().get(
  '/judge/:judgeId',
  tbValidator(
    'param',
    Type.Object({
      judgeId: Type.String({ minLength: 18, maxLength: 18, examples: ['JUDGgue04d2894de7a'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

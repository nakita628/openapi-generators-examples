import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const codeHandler = new Hono().get(
  '/code/:code',
  tbValidator('param', Type.Object({ code: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

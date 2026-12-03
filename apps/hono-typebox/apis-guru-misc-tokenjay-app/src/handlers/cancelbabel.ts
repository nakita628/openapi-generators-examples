import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cancelbabelHandler = new Hono().get(
  '/cancelbabel/:boxId',
  tbValidator('param', Type.Object({ boxId: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

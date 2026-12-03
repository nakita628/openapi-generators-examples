import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const goHandler = new Hono().get(
  '/go/:guid',
  tbValidator('param', Type.Object({ guid: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

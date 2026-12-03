import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rootHandler = new Hono().get(
  '/',
  tbValidator('param', Type.Object({ path: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

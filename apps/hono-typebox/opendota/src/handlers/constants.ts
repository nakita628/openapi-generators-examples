import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const constantsHandler = new Hono().get(
  '/constants/:resource',
  tbValidator('param', Type.Object({ resource: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

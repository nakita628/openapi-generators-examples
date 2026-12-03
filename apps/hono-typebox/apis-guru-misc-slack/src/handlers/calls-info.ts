import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const callsInfoHandler = new Hono().get(
  '/calls.info',
  tbValidator('query', Type.Object({ id: Type.String() })),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

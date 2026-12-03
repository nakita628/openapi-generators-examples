import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const belegeHandler = new Hono().get(
  '/belege/:belegUuid',
  tbValidator('param', Type.Object({ belegUuid: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

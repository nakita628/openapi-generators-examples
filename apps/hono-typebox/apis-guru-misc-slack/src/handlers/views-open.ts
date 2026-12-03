import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const viewsOpenHandler = new Hono().get(
  '/views.open',
  tbValidator('query', Type.Object({ trigger_id: Type.String(), view: Type.String() })),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

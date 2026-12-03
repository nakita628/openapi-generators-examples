import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const viewsPushHandler = new Hono().get(
  '/views.push',
  tbValidator('query', Type.Object({ trigger_id: Type.String(), view: Type.String() })),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

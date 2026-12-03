import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dialogOpenHandler = new Hono().get(
  '/dialog.open',
  tbValidator('query', Type.Object({ dialog: Type.String(), trigger_id: Type.String() })),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

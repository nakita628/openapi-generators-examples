import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sharedItemsAppItemsHandler = new Hono().get(
  '/shared_items#app_items',
  tbValidator('header', Type.Object({ boxapi: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

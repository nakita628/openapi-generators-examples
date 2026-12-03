import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sharedItemsAppItemsHandler = new Hono().get(
  '/shared_items#app_items',
  sValidator('header', v.object({ boxapi: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

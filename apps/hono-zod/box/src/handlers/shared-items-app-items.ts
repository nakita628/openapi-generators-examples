import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sharedItemsAppItemsHandler = new Hono().get(
  '/shared_items#app_items',
  sValidator('header', z.object({ boxapi: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

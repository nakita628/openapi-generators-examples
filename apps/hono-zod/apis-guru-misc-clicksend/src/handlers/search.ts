import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono().get(
  '/search/contacts-lists?q=:q',
  sValidator('param', z.object({ q: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

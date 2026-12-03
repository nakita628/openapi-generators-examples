import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono().get(
  '/search/contacts-lists?q=:q',
  sValidator('param', v.object({ q: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoryDeleteJsonHandler = new Hono().delete(
  '/category.delete.json',
  sValidator('query', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhookDeleteJsonHandler = new Hono().delete(
  '/webhook.delete.json',
  sValidator('query', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

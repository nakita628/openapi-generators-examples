import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webhookDeleteJsonHandler = new Hono().delete(
  '/webhook.delete.json',
  tbValidator('query', Type.Object({ id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

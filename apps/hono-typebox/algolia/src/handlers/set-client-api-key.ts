import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const setClientApiKeyHandler = new Hono().get(
  '/setClientApiKey',
  tbValidator('query', Type.Object({ apiKey: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

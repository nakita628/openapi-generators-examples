import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const healthHandler = new Hono().get(
  '/health/check',
  tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
  (c) => { throw new Error('Not implemented') },
)

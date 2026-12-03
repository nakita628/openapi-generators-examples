import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const riftboundHandler = new Hono().get(
  '/riftbound/content/v1/contents',
  tbValidator('query', Type.Object({ locale: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)

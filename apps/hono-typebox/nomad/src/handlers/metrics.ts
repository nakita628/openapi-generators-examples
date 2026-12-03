import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const metricsHandler = new Hono().get(
  '/metrics',
  tbValidator('query', Type.Object({ format: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)

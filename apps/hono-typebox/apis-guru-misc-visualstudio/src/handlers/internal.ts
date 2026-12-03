import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  tbValidator('query', Type.Object({ macAddress: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)

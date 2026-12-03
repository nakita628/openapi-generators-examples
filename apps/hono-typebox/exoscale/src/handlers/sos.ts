import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  tbValidator('param', Type.Object({ bucket: Type.String() })),
  tbValidator('query', Type.Object({ key: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)

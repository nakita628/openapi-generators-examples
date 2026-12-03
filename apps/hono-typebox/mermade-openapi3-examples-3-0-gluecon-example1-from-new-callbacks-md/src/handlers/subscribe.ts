import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  tbValidator('json', Type.Object({ url: Type.Optional(Type.String({ format: 'uri' })) })),
  (c) => { throw new Error('Not implemented') },
)

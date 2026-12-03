import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const badgeHandler = new Hono().get(
  '/badge',
  tbValidator('query', Type.Object({ url: Type.String({ format: 'uri' }) })),
  (c) => { throw new Error('Not implemented') },
)

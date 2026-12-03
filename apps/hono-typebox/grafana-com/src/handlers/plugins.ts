import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pluginsHandler = new Hono().get(
  '/plugins/:slug',
  tbValidator('param', Type.Object({ slug: Type.String() })),
  tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)

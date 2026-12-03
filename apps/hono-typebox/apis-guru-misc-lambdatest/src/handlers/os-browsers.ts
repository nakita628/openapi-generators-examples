import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const osBrowsersHandler = new Hono().get(
  '/os-browsers',
  tbValidator('query', Type.Object({ os: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)

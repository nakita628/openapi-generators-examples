import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const infoHandler = new Hono().get(
  '/info',
  tbValidator('query', Type.Object({ site: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getstateabbreviationHandler = new Hono().get(
  '/getstateabbreviation',
  tbValidator('query', Type.Object({ license: Type.String(), state: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

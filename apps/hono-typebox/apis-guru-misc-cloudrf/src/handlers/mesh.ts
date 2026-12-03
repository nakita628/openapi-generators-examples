import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const meshHandler = new Hono().get(
  '/mesh',
  tbValidator('query', Type.Object({ network: Type.String(), name: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

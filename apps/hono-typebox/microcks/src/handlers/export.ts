import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const exportHandler = new Hono().get(
  '/export',
  tbValidator('query', Type.Object({ serviceIds: Type.Array(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)

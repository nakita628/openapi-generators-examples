import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getRegionsHandler = new Hono().get(
  '/getRegions',
  tbValidator('query', Type.Object({ jwt: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

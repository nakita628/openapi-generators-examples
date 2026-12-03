import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiRegistryHandler = new Hono().get(
  '/api-registry/:uuid',
  tbValidator('param', Type.Object({ uuid: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

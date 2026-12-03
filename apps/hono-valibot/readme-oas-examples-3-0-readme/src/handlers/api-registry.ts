import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiRegistryHandler = new Hono().get(
  '/api-registry/:uuid',
  sValidator('param', v.object({ uuid: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

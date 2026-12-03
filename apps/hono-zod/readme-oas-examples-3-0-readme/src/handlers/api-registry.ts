import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiRegistryHandler = new Hono().get(
  '/api-registry/:uuid',
  sValidator('param', z.object({ uuid: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

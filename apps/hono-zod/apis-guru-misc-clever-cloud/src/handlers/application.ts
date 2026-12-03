import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const applicationHandler = new Hono()
  .get(
    '/application/:appId/environment',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/application/:appId/environment',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

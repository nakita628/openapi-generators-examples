import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const merchantsHandler = new Hono()
  .get(
    '/merchants/:merchantAccount/connectedDevices',
    sValidator('param', z.object({ merchantAccount: z.string() })),
    sValidator('query', z.object({ store: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/async',
    sValidator('param', z.object({ merchantAccount: z.string(), deviceId: z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantAccount/devices/:deviceId/status',
    sValidator('param', z.object({ merchantAccount: z.string(), deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/sync',
    sValidator('param', z.object({ merchantAccount: z.string(), deviceId: z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )

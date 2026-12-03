import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const merchantsHandler = new Hono()
  .get(
    '/merchants/:merchantAccount/connectedDevices',
    sValidator('param', v.object({ merchantAccount: v.string() })),
    sValidator('query', v.partial(v.object({ store: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/async',
    sValidator('param', v.object({ merchantAccount: v.string(), deviceId: v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantAccount/devices/:deviceId/status',
    sValidator('param', v.object({ merchantAccount: v.string(), deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/sync',
    sValidator('param', v.object({ merchantAccount: v.string(), deviceId: v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const merchantsHandler = new Hono()
  .get(
    '/merchants/:merchantAccount/connectedDevices',
    tbValidator('param', Type.Object({ merchantAccount: Type.String() })),
    tbValidator('query', Type.Object({ store: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/async',
    tbValidator('param', Type.Object({ merchantAccount: Type.String(), deviceId: Type.String() })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantAccount/devices/:deviceId/status',
    tbValidator('param', Type.Object({ merchantAccount: Type.String(), deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/sync',
    tbValidator('param', Type.Object({ merchantAccount: Type.String(), deviceId: Type.String() })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const merchantsHandler = new Hono()
  .get(
    '/merchants/:merchantAccount/connectedDevices',
    sValidator('param', type({ merchantAccount: 'string' })),
    sValidator('query', type({ 'store?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/async',
    sValidator('param', type({ merchantAccount: 'string', deviceId: 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantAccount/devices/:deviceId/status',
    sValidator('param', type({ merchantAccount: 'string', deviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/sync',
    sValidator('param', type({ merchantAccount: 'string', deviceId: 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/allowed_networks/:nodeId',
    sValidator('param', type({ nodeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId',
    sValidator('param', type({ nodeId: 'string' })),
    sValidator('json', type({ 'value?': type({}).describe('New value of the allowed networks') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId/diff',
    sValidator('param', type({ nodeId: 'string' })),
    sValidator(
      'json',
      type({
        'allowed_networks?': type({
          'add?': type('unknown[]').describe(
            'List of networks to add to existing allowed networks for that server',
          ),
          'delete?': type('unknown[]').describe(
            'List of networks to remove from existing allowed networks for that server',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/:settingId', sValidator('param', type({ settingId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/:settingId',
    sValidator('param', type({ settingId: 'string' })),
    sValidator('json', type({ 'value?': type('string').describe('New value of the setting') })),
    (c) => { throw new Error('Not implemented') },
  )

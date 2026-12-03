import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OrganizationSchema, ReceiverSchema, SenderSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings/organizations', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/settings/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/organizations/:organizationName',
    sValidator('param', type({ organizationName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName',
    sValidator('param', type({ organizationName: 'string' })),
    sValidator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName',
    sValidator('param', type({ organizationName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers',
    sValidator('param', type({ organizationName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator('param', type({ organizationName: 'string', receiverName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator('param', type({ organizationName: 'string', receiverName: 'string' })),
    sValidator('json', ReceiverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator('param', type({ organizationName: 'string', receiverName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders',
    sValidator('param', type({ organizationName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator('param', type({ organizationName: 'string', senderName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator('param', type({ organizationName: 'string', senderName: 'string' })),
    sValidator('json', SenderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator('param', type({ organizationName: 'string', senderName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

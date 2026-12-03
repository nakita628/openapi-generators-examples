import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OrganizationSchema, ReceiverSchema, SenderSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings/organizations', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/settings/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/organizations/:organizationName',
    sValidator('param', v.object({ organizationName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName',
    sValidator('param', v.object({ organizationName: v.string() })),
    sValidator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName',
    sValidator('param', v.object({ organizationName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers',
    sValidator('param', v.object({ organizationName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator('param', v.object({ organizationName: v.string(), receiverName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator('param', v.object({ organizationName: v.string(), receiverName: v.string() })),
    sValidator('json', ReceiverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator('param', v.object({ organizationName: v.string(), receiverName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders',
    sValidator('param', v.object({ organizationName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator('param', v.object({ organizationName: v.string(), senderName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator('param', v.object({ organizationName: v.string(), senderName: v.string() })),
    sValidator('json', SenderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator('param', v.object({ organizationName: v.string(), senderName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

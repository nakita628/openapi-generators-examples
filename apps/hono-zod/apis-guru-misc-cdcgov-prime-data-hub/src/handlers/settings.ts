import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OrganizationSchema, ReceiverSchema, SenderSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings/organizations', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/settings/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/organizations/:organizationName',
    sValidator('param', z.object({ organizationName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName',
    sValidator('param', z.object({ organizationName: z.string() })),
    sValidator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName',
    sValidator('param', z.object({ organizationName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers',
    sValidator('param', z.object({ organizationName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator('param', z.object({ organizationName: z.string(), receiverName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator('param', z.object({ organizationName: z.string(), receiverName: z.string() })),
    sValidator('json', ReceiverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator('param', z.object({ organizationName: z.string(), receiverName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders',
    sValidator('param', z.object({ organizationName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator('param', z.object({ organizationName: z.string(), senderName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator('param', z.object({ organizationName: z.string(), senderName: z.string() })),
    sValidator('json', SenderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator('param', z.object({ organizationName: z.string(), senderName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

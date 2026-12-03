import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OrganizationSchema, ReceiverSchema, SenderSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings/organizations', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/settings/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/organizations/:organizationName',
    tbValidator('param', Type.Object({ organizationName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName',
    tbValidator('param', Type.Object({ organizationName: Type.String() })),
    tbValidator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName',
    tbValidator('param', Type.Object({ organizationName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers',
    tbValidator('param', Type.Object({ organizationName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    tbValidator(
      'param',
      Type.Object({ organizationName: Type.String(), receiverName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    tbValidator(
      'param',
      Type.Object({ organizationName: Type.String(), receiverName: Type.String() }),
    ),
    tbValidator('json', ReceiverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    tbValidator(
      'param',
      Type.Object({ organizationName: Type.String(), receiverName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders',
    tbValidator('param', Type.Object({ organizationName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders/:senderName',
    tbValidator(
      'param',
      Type.Object({ organizationName: Type.String(), senderName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/senders/:senderName',
    tbValidator(
      'param',
      Type.Object({ organizationName: Type.String(), senderName: Type.String() }),
    ),
    tbValidator('json', SenderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/senders/:senderName',
    tbValidator(
      'param',
      Type.Object({ organizationName: Type.String(), senderName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

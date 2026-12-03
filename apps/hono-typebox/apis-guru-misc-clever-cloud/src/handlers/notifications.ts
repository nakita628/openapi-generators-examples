import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/emailhooks/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/emailhooks/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/emailhooks/:ownerId/:id',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/emailhooks/:ownerId/:id',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/notifications/info/events', (c) => { throw new Error('Not implemented') })
  .get('/notifications/info/webhookformats', (c) => { throw new Error('Not implemented') })
  .get(
    '/notifications/webhooks/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/webhooks/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/webhooks/:ownerId/:id',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/webhooks/:ownerId/:id',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

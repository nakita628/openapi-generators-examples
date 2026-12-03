import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/emailhooks/:ownerId',
    sValidator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/emailhooks/:ownerId',
    sValidator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/emailhooks/:ownerId/:id',
    sValidator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/emailhooks/:ownerId/:id',
    sValidator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/notifications/info/events', (c) => { throw new Error('Not implemented') })
  .get('/notifications/info/webhookformats', (c) => { throw new Error('Not implemented') })
  .get(
    '/notifications/webhooks/:ownerId',
    sValidator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/webhooks/:ownerId',
    sValidator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/webhooks/:ownerId/:id',
    sValidator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/webhooks/:ownerId/:id',
    sValidator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

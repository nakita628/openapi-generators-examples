import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { WebhookSchema, IdSchema } from '../components'

export const webhooksHandler = new Hono()
  .get('/webhooks/', (c) => { throw new Error('Not implemented') })
  .post('/webhooks/', tbValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:id/', tbValidator('param', Type.Object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:id/',
    tbValidator('param', Type.Object({ id: IdSchema })),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks/:id/', tbValidator('param', Type.Object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/webhooks/:id/',
    tbValidator('param', Type.Object({ id: IdSchema })),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )

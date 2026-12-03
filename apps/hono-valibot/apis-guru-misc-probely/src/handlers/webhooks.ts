import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WebhookSchema, IdSchema } from '../components'

export const webhooksHandler = new Hono()
  .get('/webhooks/', (c) => { throw new Error('Not implemented') })
  .post('/webhooks/', sValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:id/', sValidator('param', v.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:id/',
    sValidator('param', v.object({ id: IdSchema })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks/:id/', sValidator('param', v.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/webhooks/:id/',
    sValidator('param', v.object({ id: IdSchema })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )

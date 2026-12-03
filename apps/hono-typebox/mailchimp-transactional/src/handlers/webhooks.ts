import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  WebhooksAddRequestSchema,
  WebhooksDeleteRequestSchema,
  WebhooksInfoRequestSchema,
  WebhooksListRequestSchema,
  WebhooksUpdateRequestSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .post('/webhooks/list', tbValidator('json', WebhooksListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhooks/add', tbValidator('json', WebhooksAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhooks/info', tbValidator('json', WebhooksInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhooks/update', tbValidator('json', WebhooksUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhooks/delete', tbValidator('json', WebhooksDeleteRequestSchema), (c) => { throw new Error('Not implemented') })

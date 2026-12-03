import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  WebhooksAddRequestSchema,
  WebhooksDeleteRequestSchema,
  WebhooksInfoRequestSchema,
  WebhooksListRequestSchema,
  WebhooksUpdateRequestSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .post('/webhooks/list', sValidator('json', WebhooksListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhooks/add', sValidator('json', WebhooksAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhooks/info', sValidator('json', WebhooksInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhooks/update', sValidator('json', WebhooksUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/webhooks/delete', sValidator('json', WebhooksDeleteRequestSchema), (c) => { throw new Error('Not implemented') })

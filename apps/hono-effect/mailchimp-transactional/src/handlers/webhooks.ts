import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  WebhooksAddRequestSchema,
  WebhooksDeleteRequestSchema,
  WebhooksInfoRequestSchema,
  WebhooksListRequestSchema,
  WebhooksUpdateRequestSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/list',
    sValidator('json', Schema.toStandardSchemaV1(WebhooksListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/add',
    sValidator('json', Schema.toStandardSchemaV1(WebhooksAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/info',
    sValidator('json', Schema.toStandardSchemaV1(WebhooksInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/update',
    sValidator('json', Schema.toStandardSchemaV1(WebhooksUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/delete',
    sValidator('json', Schema.toStandardSchemaV1(WebhooksDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

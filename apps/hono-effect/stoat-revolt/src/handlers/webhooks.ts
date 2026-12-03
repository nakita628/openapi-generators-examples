import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  IdSchema,
  DataMessageSendSchema,
  DataEditMessageSchema,
  DataEditWebhookSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .delete(
    '/webhooks/:webhook_id/:token/:message_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: IdSchema, token: Schema.String, message_id: IdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token/:message_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: IdSchema, token: Schema.String, message_id: IdSchema }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataEditMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataMessageSendSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataEditWebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(DataEditWebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token/github',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: IdSchema, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

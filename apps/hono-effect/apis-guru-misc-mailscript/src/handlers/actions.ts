import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AddActionAliasRequestSchema,
  AddActionCombineRequestSchema,
  AddActionDaemonRequestSchema,
  AddActionForwardRequestSchema,
  AddActionReplyAllRequestSchema,
  AddActionReplyRequestSchema,
  AddActionSendRequestSchema,
  AddActionSmsRequestSchema,
  AddActionWebhookRequestSchema,
} from '../components'

export const actionsHandler = new Hono()
  .get('/actions', (c) => { throw new Error('Not implemented') })
  .post(
    '/actions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          AddActionCombineRequestSchema,
          AddActionSmsRequestSchema,
          AddActionWebhookRequestSchema,
          AddActionDaemonRequestSchema,
          AddActionSendRequestSchema,
          AddActionForwardRequestSchema,
          AddActionForwardRequestSchema,
          AddActionReplyRequestSchema,
          AddActionReplyAllRequestSchema,
          AddActionAliasRequestSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:action',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          AddActionCombineRequestSchema,
          AddActionSmsRequestSchema,
          AddActionWebhookRequestSchema,
          AddActionDaemonRequestSchema,
          AddActionSendRequestSchema,
          AddActionForwardRequestSchema,
          AddActionForwardRequestSchema,
          AddActionReplyRequestSchema,
          AddActionReplyAllRequestSchema,
          AddActionAliasRequestSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:action',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

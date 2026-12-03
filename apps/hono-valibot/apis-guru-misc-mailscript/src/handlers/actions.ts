import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.union([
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:action',
    sValidator('param', v.object({ action: v.string() })),
    sValidator(
      'json',
      v.union([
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actions/:action', sValidator('param', v.object({ action: v.string() })), (c) => { throw new Error('Not implemented') })

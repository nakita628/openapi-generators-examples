import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'json',
      Type.Union([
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
    tbValidator('param', Type.Object({ action: Type.String() })),
    tbValidator(
      'json',
      Type.Union([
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
  .delete(
    '/actions/:action',
    tbValidator('param', Type.Object({ action: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

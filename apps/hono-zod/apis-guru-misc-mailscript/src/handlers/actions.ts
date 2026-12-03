import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.xor([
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
    sValidator('param', z.object({ action: z.string() })),
    sValidator(
      'json',
      z.xor([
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
  .delete('/actions/:action', sValidator('param', z.object({ action: z.string() })), (c) => { throw new Error('Not implemented') })

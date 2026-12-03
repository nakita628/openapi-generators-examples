import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(AddActionCombineRequestSchema).or(AddActionSmsRequestSchema)).or(
                      AddActionWebhookRequestSchema,
                    ),
                  ).or(AddActionDaemonRequestSchema),
                ).or(AddActionSendRequestSchema),
              ).or(AddActionForwardRequestSchema),
            ).or(AddActionForwardRequestSchema),
          ).or(AddActionReplyRequestSchema),
        ).or(AddActionReplyAllRequestSchema),
      ).or(AddActionAliasRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:action',
    sValidator('param', type({ action: 'string' })),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(AddActionCombineRequestSchema).or(AddActionSmsRequestSchema)).or(
                      AddActionWebhookRequestSchema,
                    ),
                  ).or(AddActionDaemonRequestSchema),
                ).or(AddActionSendRequestSchema),
              ).or(AddActionForwardRequestSchema),
            ).or(AddActionForwardRequestSchema),
          ).or(AddActionReplyRequestSchema),
        ).or(AddActionReplyAllRequestSchema),
      ).or(AddActionAliasRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actions/:action', sValidator('param', type({ action: 'string' })), (c) => { throw new Error('Not implemented') })

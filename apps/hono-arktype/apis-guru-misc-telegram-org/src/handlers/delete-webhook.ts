import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deleteWebhookHandler = new Hono().post(
  '/deleteWebhook',
  sValidator(
    'json',
    type({
      'drop_pending_updates?': type('boolean').describe('Pass *True* to drop all pending updates'),
    }),
  ),
  sValidator(
    'form',
    type({
      'drop_pending_updates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass *True* to drop all pending updates'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

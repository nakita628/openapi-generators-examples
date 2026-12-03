import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteWebhookHandler = new Hono().post(
  '/deleteWebhook',
  sValidator(
    'json',
    v.partial(
      v.object({
        drop_pending_updates: v.pipe(
          v.boolean(),
          v.description('Pass *True* to drop all pending updates'),
        ),
      }),
    ),
  ),
  sValidator(
    'form',
    v.partial(
      v.object({
        drop_pending_updates: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass *True* to drop all pending updates'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

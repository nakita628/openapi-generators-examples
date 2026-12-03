import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhookCreateJsonHandler = new Hono().post(
  '/webhook.create.json',
  sValidator(
    'query',
    type({
      entity: 'string',
      action: 'string',
      'callback?': 'string',
      'label?': 'string',
      'fields?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

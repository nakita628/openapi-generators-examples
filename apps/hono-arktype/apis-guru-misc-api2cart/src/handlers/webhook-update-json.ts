import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhookUpdateJsonHandler = new Hono().put(
  '/webhook.update.json',
  sValidator(
    'query',
    type({
      id: 'string',
      'callback?': 'string',
      'label?': 'string',
      'fields?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

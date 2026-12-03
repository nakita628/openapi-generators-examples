import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const orderInfoJsonHandler = new Hono().get(
  '/order.info.json',
  sValidator(
    'query',
    type({
      'order_id?': 'string',
      'id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
      'enable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

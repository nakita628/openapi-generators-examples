import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const orderUpdateJsonHandler = new Hono().put(
  '/order.update.json',
  sValidator(
    'query',
    type({
      order_id: 'string',
      'store_id?': 'string',
      'order_status?': 'string',
      'comment?': 'string',
      'admin_comment?': 'string',
      'admin_private_comment?': 'string',
      'date_modified?': 'string',
      'date_finished?': 'string',
      'financial_status?': 'string',
      'fulfillment_status?': 'string',
      'order_payment_method?': 'string',
      'send_notifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateOrderTaskRequestSchema } from '../components'

export const orderTaskHandler = new Hono()
  .get(
    '/order_task',
    sValidator(
      'query',
      type({
        'date_range?': 'string',
        'feed_type?': 'string',
        'limit?': 'string',
        'look_back_days?': 'string',
        'offset?': 'string',
        'schedule_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_task',
    sValidator('json', CreateOrderTaskRequestSchema.describe('description not needed')),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/order_task/:task_id', sValidator('param', type({ task_id: 'string' })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateOrderTaskRequestSchema } from '../components'

export const orderTaskHandler = new Hono()
  .get(
    '/order_task',
    sValidator(
      'query',
      v.partial(
        v.object({
          date_range: v.string(),
          feed_type: v.string(),
          limit: v.string(),
          look_back_days: v.string(),
          offset: v.string(),
          schedule_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_task',
    sValidator(
      'json',
      v.pipe(CreateOrderTaskRequestSchema, v.description('description not needed')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/order_task/:task_id', sValidator('param', v.object({ task_id: v.string() })), (c) => { throw new Error('Not implemented') })

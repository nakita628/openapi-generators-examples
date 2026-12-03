import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateOrderTaskRequestSchema } from '../components'

export const orderTaskHandler = new Hono()
  .get(
    '/order_task',
    sValidator(
      'query',
      z.object({
        date_range: z.string().exactOptional(),
        feed_type: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        look_back_days: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        schedule_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_task',
    sValidator(
      'json',
      CreateOrderTaskRequestSchema.meta({ description: 'description not needed' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/order_task/:task_id', sValidator('param', z.object({ task_id: z.string() })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateOrderTaskRequestSchema } from '../components'

export const orderTaskHandler = new Hono()
  .get(
    '/order_task',
    tbValidator(
      'query',
      Type.Object({
        date_range: Type.Optional(Type.String()),
        feed_type: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        look_back_days: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        schedule_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/order_task', tbValidator('json', CreateOrderTaskRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/order_task/:task_id',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

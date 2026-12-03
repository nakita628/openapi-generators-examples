import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateInventoryTaskRequestSchema } from '../components'

export const inventoryTaskHandler = new Hono()
  .get(
    '/inventory_task',
    tbValidator(
      'query',
      Type.Object({
        feed_type: Type.Optional(Type.String()),
        schedule_id: Type.Optional(Type.String()),
        look_back_days: Type.Optional(Type.String()),
        date_range: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/inventory_task', tbValidator('json', CreateInventoryTaskRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/inventory_task/:task_id',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

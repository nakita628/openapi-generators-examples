import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateInventoryTaskRequestSchema } from '../components'

export const inventoryTaskHandler = new Hono()
  .get(
    '/inventory_task',
    sValidator(
      'query',
      type({
        'feed_type?': 'string',
        'schedule_id?': 'string',
        'look_back_days?': 'string',
        'date_range?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory_task',
    sValidator(
      'json',
      CreateInventoryTaskRequestSchema.describe(
        'The request payload containing the version, feedType, and optional filterCriteria.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/inventory_task/:task_id', sValidator('param', type({ task_id: 'string' })), (c) => { throw new Error('Not implemented') })

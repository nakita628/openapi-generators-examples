import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateInventoryTaskRequestSchema } from '../components'

export const inventoryTaskHandler = new Hono()
  .get(
    '/inventory_task',
    sValidator(
      'query',
      v.partial(
        v.object({
          feed_type: v.string(),
          schedule_id: v.string(),
          look_back_days: v.string(),
          date_range: v.string(),
          limit: v.string(),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory_task',
    sValidator(
      'json',
      v.pipe(
        CreateInventoryTaskRequestSchema,
        v.description(
          'The request payload containing the version, feedType, and optional filterCriteria.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inventory_task/:task_id',
    sValidator('param', v.object({ task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

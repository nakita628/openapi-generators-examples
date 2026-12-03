import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateInventoryTaskRequestSchema } from '../components'

export const inventoryTaskHandler = new Hono()
  .get(
    '/inventory_task',
    sValidator(
      'query',
      z.object({
        feed_type: z.string().exactOptional(),
        schedule_id: z.string().exactOptional(),
        look_back_days: z.string().exactOptional(),
        date_range: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory_task',
    sValidator(
      'json',
      CreateInventoryTaskRequestSchema.meta({
        description:
          'The request payload containing the version, feedType, and optional filterCriteria.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inventory_task/:task_id',
    sValidator('param', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scheduleTemplateHandler = new Hono()
  .get(
    '/schedule_template',
    sValidator(
      'query',
      z.object({
        feed_type: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule_template/:schedule_template_id',
    sValidator('param', z.object({ schedule_template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

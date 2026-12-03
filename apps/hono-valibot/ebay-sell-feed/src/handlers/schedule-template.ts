import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const scheduleTemplateHandler = new Hono()
  .get(
    '/schedule_template',
    sValidator(
      'query',
      v.object({
        feed_type: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule_template/:schedule_template_id',
    sValidator('param', v.object({ schedule_template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

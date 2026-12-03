import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scheduleTemplateHandler = new Hono()
  .get(
    '/schedule_template',
    sValidator('query', type({ feed_type: 'string', 'limit?': 'string', 'offset?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule_template/:schedule_template_id',
    sValidator('param', type({ schedule_template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

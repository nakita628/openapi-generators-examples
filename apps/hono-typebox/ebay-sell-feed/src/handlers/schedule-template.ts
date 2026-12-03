import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const scheduleTemplateHandler = new Hono()
  .get(
    '/schedule_template',
    tbValidator(
      'query',
      Type.Object({
        feed_type: Type.String(),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule_template/:schedule_template_id',
    tbValidator('param', Type.Object({ schedule_template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

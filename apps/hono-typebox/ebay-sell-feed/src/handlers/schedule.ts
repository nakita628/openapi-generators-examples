import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateUserScheduleRequestSchema, UpdateUserScheduleRequestSchema } from '../components'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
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
  .post('/schedule', tbValidator('json', CreateUserScheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/schedule/:schedule_id',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/schedule/:schedule_id',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    tbValidator('json', UpdateUserScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule_id',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/:schedule_id/download_result_file',
    tbValidator('param', Type.Object({ schedule_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const maintenanceHandler = new Hono()
  .delete(
    '/maintenance/subscribers/:type',
    tbValidator('param', Type.Object({ type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance/analytics/:type',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator(
      'form',
      Type.Object({ before_date: Type.Optional(Type.String({ format: 'date' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance/subscriptions/unconfirmed',
    tbValidator(
      'form',
      Type.Object({ before_date: Type.Optional(Type.String({ format: 'date' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

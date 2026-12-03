import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const devicePinnersHandler = new Hono()
  .get(
    '/device_pinners/:device_pinner_id',
    tbValidator('param', Type.Object({ device_pinner_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    tbValidator('param', Type.Object({ device_pinner_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const devicePinnersHandler = new Hono()
  .get(
    '/device_pinners/:device_pinner_id',
    sValidator('param', type({ device_pinner_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    sValidator('param', type({ device_pinner_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

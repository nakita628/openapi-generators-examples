import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const devicePinnersHandler = new Hono()
  .get(
    '/device_pinners/:device_pinner_id',
    sValidator('param', v.object({ device_pinner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    sValidator('param', v.object({ device_pinner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

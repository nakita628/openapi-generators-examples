import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const devicePinnersHandler = new Hono()
  .get(
    '/device_pinners/:device_pinner_id',
    sValidator('param', z.object({ device_pinner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    sValidator('param', z.object({ device_pinner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

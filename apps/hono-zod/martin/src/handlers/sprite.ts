import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const spriteHandler = new Hono()
  .get(
    '/sprite/:source_ids.json',
    sValidator('param', z.object({ source_ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sprite/:source_ids.png',
    sValidator('param', z.object({ source_ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

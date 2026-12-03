import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const spriteHandler = new Hono()
  .get(
    '/sprite/:source_ids.json',
    sValidator('param', v.object({ source_ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sprite/:source_ids.png',
    sValidator('param', v.object({ source_ids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

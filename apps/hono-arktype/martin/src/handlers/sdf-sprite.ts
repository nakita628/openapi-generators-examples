import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sdfSpriteHandler = new Hono()
  .get(
    '/sdf_sprite/:source_ids.json',
    sValidator('param', type({ source_ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sdf_sprite/:source_ids.png',
    sValidator('param', type({ source_ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

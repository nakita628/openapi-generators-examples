import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sdfSpriteHandler = new Hono()
  .get(
    '/sdf_sprite/:source_ids.json',
    tbValidator('param', Type.Object({ source_ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sdf_sprite/:source_ids.png',
    tbValidator('param', Type.Object({ source_ids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

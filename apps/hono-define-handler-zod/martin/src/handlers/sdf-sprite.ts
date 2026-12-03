import { Hono } from 'hono'
import { getSdfSpriteSourceIdsJsonHandler, getSdfSpriteSourceIdsPngHandler } from '../routes'

export const sdfSpriteHandler = new Hono()
  .get(
    '/sdf_sprite/:source_ids.json',
    getSdfSpriteSourceIdsJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sdf_sprite/:source_ids.png',
    getSdfSpriteSourceIdsPngHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

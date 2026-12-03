import { Hono } from 'hono'
import { getSpriteSourceIdsJsonHandler, getSpriteSourceIdsPngHandler } from '../routes'

export const spriteHandler = new Hono()
  .get(
    '/sprite/:source_ids.json',
    getSpriteSourceIdsJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sprite/:source_ids.png',
    getSpriteSourceIdsPngHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

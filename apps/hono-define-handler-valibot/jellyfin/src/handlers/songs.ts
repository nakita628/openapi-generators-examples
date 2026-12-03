import { Hono } from 'hono'
import { getSongsItemIdInstantMixHandler } from '../routes'

export const songsHandler = new Hono().get(
  '/Songs/:itemId/InstantMix',
  getSongsItemIdInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)

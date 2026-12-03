import { Hono } from 'hono'
import { getSongsIdInstantMixHandler } from '../routes'

export const songsHandler = new Hono().get(
  '/Songs/:id/InstantMix',
  getSongsIdInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)

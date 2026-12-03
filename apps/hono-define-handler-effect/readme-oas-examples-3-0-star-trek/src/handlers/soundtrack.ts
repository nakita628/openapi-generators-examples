import { Hono } from 'hono'
import {
  getSoundtrackHandler,
  getSoundtrackSearchHandler,
  postSoundtrackSearchHandler,
} from '../routes'

export const soundtrackHandler = new Hono()
  .get(
    '/soundtrack',
    getSoundtrackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/soundtrack/search',
    getSoundtrackSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/soundtrack/search',
    postSoundtrackSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )

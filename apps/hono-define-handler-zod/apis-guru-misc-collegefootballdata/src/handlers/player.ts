import { Hono } from 'hono'
import {
  getPlayerPortalHandler,
  getPlayerReturningHandler,
  getPlayerSearchHandler,
  getPlayerUsageHandler,
} from '../routes'

export const playerHandler = new Hono()
  .get(
    '/player/portal',
    getPlayerPortalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/player/returning',
    getPlayerReturningHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/player/search',
    getPlayerSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/player/usage',
    getPlayerUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

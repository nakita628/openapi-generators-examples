import { Hono } from 'hono'
import {
  getBitsLeaderboardHandler,
  getBitsCheermotesHandler,
  getBitsCustomPowerUpsHandler,
  getBitsExtensionsHandler,
  putBitsExtensionsHandler,
} from '../routes'

export const bitsHandler = new Hono()
  .get(
    '/bits/leaderboard',
    getBitsLeaderboardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bits/cheermotes',
    getBitsCheermotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bits/custom_power_ups',
    getBitsCustomPowerUpsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bits/extensions',
    getBitsExtensionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bits/extensions',
    putBitsExtensionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getDexIdsHandler, getDexIdsDexIdHandler } from '../routes'

export const dexIdsHandler = new Hono()
  .get(
    '/dex-ids',
    getDexIdsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dex-ids/:dexId',
    getDexIdsDexIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

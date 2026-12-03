import { Hono } from 'hono'
import { getUpgradeHandler, postUpgradeHandler } from '../routes'

export const upgradeHandler = new Hono()
  .get(
    '/_upgrade',
    getUpgradeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_upgrade',
    postUpgradeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

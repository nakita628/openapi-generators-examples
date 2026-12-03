import { Hono } from 'hono'
import { getEntitlementsDropsHandler, patchEntitlementsDropsHandler } from '../routes'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements/drops',
    getEntitlementsDropsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/entitlements/drops',
    patchEntitlementsDropsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getEntitlementsHandler, postEntitlementsHandler } from '../routes'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements',
    getEntitlementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/entitlements',
    postEntitlementsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )

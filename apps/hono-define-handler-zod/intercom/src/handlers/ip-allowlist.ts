import { Hono } from 'hono'
import { getIpAllowlistHandler, putIpAllowlistHandler } from '../routes'

export const ipAllowlistHandler = new Hono()
  .get(
    '/ip_allowlist',
    getIpAllowlistHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ip_allowlist',
    putIpAllowlistHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )

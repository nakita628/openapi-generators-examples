import { Hono } from 'hono'
import { getXpackHandler, getXpackUsageHandler } from '../routes'

export const xpackHandler = new Hono()
  .get(
    '/_xpack',
    getXpackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_xpack/usage',
    getXpackUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

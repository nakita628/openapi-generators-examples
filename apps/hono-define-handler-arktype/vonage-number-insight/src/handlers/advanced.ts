import { Hono } from 'hono'
import { getAdvancedAsyncFormatHandler, getAdvancedFormatHandler } from '../routes'

export const advancedHandler = new Hono()
  .get(
    '/advanced/async/:format',
    getAdvancedAsyncFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/advanced/:format',
    getAdvancedFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getLoggingOptionsHandler, postLoggingOptionsHandler } from '../routes'

export const loggingOptionsHandler = new Hono()
  .get(
    '/loggingOptions',
    getLoggingOptionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loggingOptions',
    postLoggingOptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )

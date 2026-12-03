import { Hono } from 'hono'
import { getLoggingHandler, putLoggingHandler } from '../routes'

export const loggingHandler = new Hono()
  .get(
    '/logging',
    getLoggingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/logging',
    putLoggingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )

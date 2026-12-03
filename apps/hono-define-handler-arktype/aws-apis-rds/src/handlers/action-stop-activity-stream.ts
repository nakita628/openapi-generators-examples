import { Hono } from 'hono'
import { getActionStopActivityStreamHandler, postActionStopActivityStreamHandler } from '../routes'

export const actionStopActivityStreamHandler = new Hono()
  .get(
    '/#Action=StopActivityStream',
    getActionStopActivityStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StopActivityStream',
    postActionStopActivityStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

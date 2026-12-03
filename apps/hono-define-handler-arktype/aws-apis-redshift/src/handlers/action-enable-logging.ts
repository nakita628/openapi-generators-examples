import { Hono } from 'hono'
import { getActionEnableLoggingHandler, postActionEnableLoggingHandler } from '../routes'

export const actionEnableLoggingHandler = new Hono()
  .get(
    '/#Action=EnableLogging',
    getActionEnableLoggingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableLogging',
    postActionEnableLoggingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

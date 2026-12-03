import { Hono } from 'hono'
import { getActionDisableLoggingHandler, postActionDisableLoggingHandler } from '../routes'

export const actionDisableLoggingHandler = new Hono()
  .get(
    '/#Action=DisableLogging',
    getActionDisableLoggingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableLogging',
    postActionDisableLoggingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

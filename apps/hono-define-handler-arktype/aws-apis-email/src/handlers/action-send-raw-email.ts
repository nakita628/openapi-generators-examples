import { Hono } from 'hono'
import { getActionSendRawEmailHandler, postActionSendRawEmailHandler } from '../routes'

export const actionSendRawEmailHandler = new Hono()
  .get(
    '/#Action=SendRawEmail',
    getActionSendRawEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SendRawEmail',
    postActionSendRawEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

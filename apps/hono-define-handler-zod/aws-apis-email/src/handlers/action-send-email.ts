import { Hono } from 'hono'
import { getActionSendEmailHandler, postActionSendEmailHandler } from '../routes'

export const actionSendEmailHandler = new Hono()
  .get(
    '/#Action=SendEmail',
    getActionSendEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SendEmail',
    postActionSendEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

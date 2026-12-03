import { Hono } from 'hono'
import { getActionSendTemplatedEmailHandler, postActionSendTemplatedEmailHandler } from '../routes'

export const actionSendTemplatedEmailHandler = new Hono()
  .get(
    '/#Action=SendTemplatedEmail',
    getActionSendTemplatedEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SendTemplatedEmail',
    postActionSendTemplatedEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

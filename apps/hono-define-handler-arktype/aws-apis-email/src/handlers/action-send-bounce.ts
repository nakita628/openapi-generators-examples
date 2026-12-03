import { Hono } from 'hono'
import { getActionSendBounceHandler, postActionSendBounceHandler } from '../routes'

export const actionSendBounceHandler = new Hono()
  .get(
    '/#Action=SendBounce',
    getActionSendBounceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SendBounce',
    postActionSendBounceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

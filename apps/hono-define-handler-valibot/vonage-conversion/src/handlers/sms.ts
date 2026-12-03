import { Hono } from 'hono'
import { postSmsHandler } from '../routes'

export const smsHandler = new Hono().post(
  '/sms',
  postSmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

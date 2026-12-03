import { Hono } from 'hono'
import { getSmsHandler } from '../routes'

export const smsHandler = new Hono().get(
  '/sms',
  getSmsHandler(async (c) => { throw new Error('Not implemented') }),
)

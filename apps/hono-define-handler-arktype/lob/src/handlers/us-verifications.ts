import { Hono } from 'hono'
import { postUsVerificationsHandler } from '../routes'

export const usVerificationsHandler = new Hono().post(
  '/us_verifications',
  postUsVerificationsHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
)

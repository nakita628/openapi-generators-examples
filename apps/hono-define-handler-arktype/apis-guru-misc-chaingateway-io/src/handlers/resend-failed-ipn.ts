import { Hono } from 'hono'
import { postResendFailedIPNHandler } from '../routes'

export const resendFailedIpnHandler = new Hono().post(
  '/resendFailedIPN',
  postResendFailedIPNHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

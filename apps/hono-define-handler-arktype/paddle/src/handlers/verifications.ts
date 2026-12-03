import { Hono } from 'hono'
import { getVerificationsHandler, getVerificationsVerificationIdHandler } from '../routes'

export const verificationsHandler = new Hono()
  .get(
    '/verifications',
    getVerificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/verifications/:verification_id',
    getVerificationsVerificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getVerificationsHandler,
  postVerificationsHandler,
  postVerificationsVerificationVerifyHandler,
} from '../routes'

export const verificationsHandler = new Hono()
  .get(
    '/verifications',
    getVerificationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verifications',
    postVerificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verifications/:verification/verify',
    postVerificationsVerificationVerifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

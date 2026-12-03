import { Hono } from 'hono'
import { getEmailOtpAuthProvidersHandler, getEmailOtpAuthProvidersIdHandler } from '../routes'

export const emailOtpAuthProvidersHandler = new Hono()
  .get(
    '/email_otp_auth_providers',
    getEmailOtpAuthProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email_otp_auth_providers/:id',
    getEmailOtpAuthProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

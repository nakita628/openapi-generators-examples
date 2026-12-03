import { Hono } from 'hono'
import { postAuthnGcpAccountAuthenticateHandler, getAuthnGcpAccountStatusHandler } from '../routes'

export const authnGcpHandler = new Hono()
  .post(
    '/authn-gcp/:account/authenticate',
    postAuthnGcpAccountAuthenticateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authn-gcp/:account/status',
    getAuthnGcpAccountStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

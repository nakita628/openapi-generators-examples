import { Hono } from 'hono'
import { postAuthnOidcServiceIdAccountAuthenticateHandler } from '../routes'

export const authnOidcHandler = new Hono().post(
  '/authn-oidc/:service_id/:account/authenticate',
  postAuthnOidcServiceIdAccountAuthenticateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
)

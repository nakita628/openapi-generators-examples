import { Hono } from 'hono'
import { postAuthnAzureServiceIdAccountLoginAuthenticateHandler } from '../routes'

export const authnAzureHandler = new Hono().post(
  '/authn-azure/:service_id/:account/:login/authenticate',
  postAuthnAzureServiceIdAccountLoginAuthenticateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
)

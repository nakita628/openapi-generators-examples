import { Hono } from 'hono'
import { postAuthnIamServiceIdAccountLoginAuthenticateHandler } from '../routes'

export const authnIamHandler = new Hono().post(
  '/authn-iam/:service_id/:account/:login/authenticate',
  postAuthnIamServiceIdAccountLoginAuthenticateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import {
  postAuthnJwtServiceIdAccountAuthenticateHandler,
  postAuthnJwtServiceIdAccountIdAuthenticateHandler,
} from '../routes'

export const authnJwtHandler = new Hono()
  .post(
    '/authn-jwt/:service_id/:account/authenticate',
    postAuthnJwtServiceIdAccountAuthenticateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authn-jwt/:service_id/:account/:id/authenticate',
    postAuthnJwtServiceIdAccountIdAuthenticateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )

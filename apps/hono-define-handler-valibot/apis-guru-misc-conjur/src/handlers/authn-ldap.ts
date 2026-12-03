import { Hono } from 'hono'
import {
  getAuthnLdapServiceIdAccountLoginHandler,
  postAuthnLdapServiceIdAccountLoginAuthenticateHandler,
} from '../routes'

export const authnLdapHandler = new Hono()
  .get(
    '/authn-ldap/:service_id/:account/login',
    getAuthnLdapServiceIdAccountLoginHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authn-ldap/:service_id/:account/:login/authenticate',
    postAuthnLdapServiceIdAccountLoginAuthenticateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

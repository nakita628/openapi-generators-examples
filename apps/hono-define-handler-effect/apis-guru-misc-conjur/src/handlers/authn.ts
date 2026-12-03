import { Hono } from 'hono'
import {
  putAuthnAccountApiKeyHandler,
  getAuthnAccountLoginHandler,
  putAuthnAccountPasswordHandler,
  postAuthnAccountLoginAuthenticateHandler,
} from '../routes'

export const authnHandler = new Hono()
  .put(
    '/authn/:account/api_key',
    putAuthnAccountApiKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authn/:account/login',
    getAuthnAccountLoginHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authn/:account/password',
    putAuthnAccountPasswordHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authn/:account/:login/authenticate',
    postAuthnAccountLoginAuthenticateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

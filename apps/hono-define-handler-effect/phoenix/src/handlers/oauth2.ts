import { Hono } from 'hono'
import {
  getOauth2IdpNameLoginHandler,
  postOauth2IdpNameLoginHandler,
  getOauth2IdpNameTokensHandler,
} from '../routes'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/:idp_name/login',
    getOauth2IdpNameLoginHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/:idp_name/login',
    postOauth2IdpNameLoginHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/:idp_name/tokens',
    getOauth2IdpNameTokensHandler(async (c, { param, query, cookie }) => { throw new Error('Not implemented') }),
  )

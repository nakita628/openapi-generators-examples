import { Hono } from 'hono'
import { postOauth2V2TokeninfoHandler, getOauth2V2UserinfoHandler } from '../routes'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/v2/tokeninfo',
    postOauth2V2TokeninfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/v2/userinfo',
    getOauth2V2UserinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

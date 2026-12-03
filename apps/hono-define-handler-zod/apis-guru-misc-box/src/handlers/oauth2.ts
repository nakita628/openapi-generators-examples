import { Hono } from 'hono'
import {
  postOauth2RevokeHandler,
  postOauth2TokenHandler,
  postOauth2TokenRefreshHandler,
} from '../routes'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/revoke',
    postOauth2RevokeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/token',
    postOauth2TokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/token#refresh',
    postOauth2TokenRefreshHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  postOauth2TokenHandler,
  postOauth2TokenRefreshHandler,
  postOauth2RevokeHandler,
} from '../routes'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/token',
    postOauth2TokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/token#refresh',
    postOauth2TokenRefreshHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/revoke',
    postOauth2RevokeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  postAuthObtainIndexHandler,
  postAuthRefreshIndexHandler,
  postAuthRevokeIndexHandler,
  postAuthVerifyIndexHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/obtain/',
    postAuthObtainIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/refresh/',
    postAuthRefreshIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/revoke/',
    postAuthRevokeIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/verify/',
    postAuthVerifyIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

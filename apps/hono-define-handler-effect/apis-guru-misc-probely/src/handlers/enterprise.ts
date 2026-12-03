import { Hono } from 'hono'
import {
  postEnterpriseAuthObtainIndexHandler,
  postEnterpriseAuthRefreshIndexHandler,
  postEnterpriseAuthRevokeIndexHandler,
  postEnterpriseAuthVerifyIndexHandler,
} from '../routes'

export const enterpriseHandler = new Hono()
  .post(
    '/enterprise/auth/obtain/',
    postEnterpriseAuthObtainIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enterprise/auth/refresh/',
    postEnterpriseAuthRefreshIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enterprise/auth/revoke/',
    postEnterpriseAuthRevokeIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enterprise/auth/verify/',
    postEnterpriseAuthVerifyIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )

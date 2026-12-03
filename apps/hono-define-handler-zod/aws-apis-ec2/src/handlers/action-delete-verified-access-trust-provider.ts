import { Hono } from 'hono'
import {
  getActionDeleteVerifiedAccessTrustProviderHandler,
  postActionDeleteVerifiedAccessTrustProviderHandler,
} from '../routes'

export const actionDeleteVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessTrustProvider',
    getActionDeleteVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVerifiedAccessTrustProvider',
    postActionDeleteVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

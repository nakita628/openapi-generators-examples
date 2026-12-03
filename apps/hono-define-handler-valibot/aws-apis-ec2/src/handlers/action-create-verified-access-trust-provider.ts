import { Hono } from 'hono'
import {
  getActionCreateVerifiedAccessTrustProviderHandler,
  postActionCreateVerifiedAccessTrustProviderHandler,
} from '../routes'

export const actionCreateVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessTrustProvider',
    getActionCreateVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVerifiedAccessTrustProvider',
    postActionCreateVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

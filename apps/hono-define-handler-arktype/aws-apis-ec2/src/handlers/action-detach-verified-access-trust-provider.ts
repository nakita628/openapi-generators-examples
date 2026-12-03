import { Hono } from 'hono'
import {
  getActionDetachVerifiedAccessTrustProviderHandler,
  postActionDetachVerifiedAccessTrustProviderHandler,
} from '../routes'

export const actionDetachVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=DetachVerifiedAccessTrustProvider',
    getActionDetachVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachVerifiedAccessTrustProvider',
    postActionDetachVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

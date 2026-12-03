import { Hono } from 'hono'
import {
  getActionModifyVerifiedAccessTrustProviderHandler,
  postActionModifyVerifiedAccessTrustProviderHandler,
} from '../routes'

export const actionModifyVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessTrustProvider',
    getActionModifyVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVerifiedAccessTrustProvider',
    postActionModifyVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

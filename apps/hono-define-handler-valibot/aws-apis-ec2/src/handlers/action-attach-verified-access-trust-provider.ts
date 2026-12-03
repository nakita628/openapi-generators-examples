import { Hono } from 'hono'
import {
  getActionAttachVerifiedAccessTrustProviderHandler,
  postActionAttachVerifiedAccessTrustProviderHandler,
} from '../routes'

export const actionAttachVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=AttachVerifiedAccessTrustProvider',
    getActionAttachVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachVerifiedAccessTrustProvider',
    postActionAttachVerifiedAccessTrustProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

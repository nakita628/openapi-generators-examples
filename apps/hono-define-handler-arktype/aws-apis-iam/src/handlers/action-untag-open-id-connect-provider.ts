import { Hono } from 'hono'
import {
  getActionUntagOpenIDConnectProviderHandler,
  postActionUntagOpenIDConnectProviderHandler,
} from '../routes'

export const actionUntagOpenIdConnectProviderHandler = new Hono()
  .get(
    '/#Action=UntagOpenIDConnectProvider',
    getActionUntagOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UntagOpenIDConnectProvider',
    postActionUntagOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getActionCreateOpenIDConnectProviderHandler,
  postActionCreateOpenIDConnectProviderHandler,
} from '../routes'

export const actionCreateOpenIdConnectProviderHandler = new Hono()
  .get(
    '/#Action=CreateOpenIDConnectProvider',
    getActionCreateOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateOpenIDConnectProvider',
    postActionCreateOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

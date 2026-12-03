import { Hono } from 'hono'
import {
  getActionGetOpenIDConnectProviderHandler,
  postActionGetOpenIDConnectProviderHandler,
} from '../routes'

export const actionGetOpenIdConnectProviderHandler = new Hono()
  .get(
    '/#Action=GetOpenIDConnectProvider',
    getActionGetOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetOpenIDConnectProvider',
    postActionGetOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

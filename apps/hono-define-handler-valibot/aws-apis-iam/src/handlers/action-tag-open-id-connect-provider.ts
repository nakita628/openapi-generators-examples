import { Hono } from 'hono'
import {
  getActionTagOpenIDConnectProviderHandler,
  postActionTagOpenIDConnectProviderHandler,
} from '../routes'

export const actionTagOpenIdConnectProviderHandler = new Hono()
  .get(
    '/#Action=TagOpenIDConnectProvider',
    getActionTagOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TagOpenIDConnectProvider',
    postActionTagOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

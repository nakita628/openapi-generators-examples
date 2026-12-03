import { Hono } from 'hono'
import {
  getActionDeleteOpenIDConnectProviderHandler,
  postActionDeleteOpenIDConnectProviderHandler,
} from '../routes'

export const actionDeleteOpenIdConnectProviderHandler = new Hono()
  .get(
    '/#Action=DeleteOpenIDConnectProvider',
    getActionDeleteOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteOpenIDConnectProvider',
    postActionDeleteOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

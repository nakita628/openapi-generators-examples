import { Hono } from 'hono'
import {
  getActionRemoveClientIDFromOpenIDConnectProviderHandler,
  postActionRemoveClientIDFromOpenIDConnectProviderHandler,
} from '../routes'

export const actionRemoveClientIdFromOpenIdConnectProviderHandler = new Hono()
  .get(
    '/#Action=RemoveClientIDFromOpenIDConnectProvider',
    getActionRemoveClientIDFromOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveClientIDFromOpenIDConnectProvider',
    postActionRemoveClientIDFromOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

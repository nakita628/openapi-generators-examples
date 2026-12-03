import { Hono } from 'hono'
import {
  getActionAddClientIDToOpenIDConnectProviderHandler,
  postActionAddClientIDToOpenIDConnectProviderHandler,
} from '../routes'

export const actionAddClientIdToOpenIdConnectProviderHandler = new Hono()
  .get(
    '/#Action=AddClientIDToOpenIDConnectProvider',
    getActionAddClientIDToOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddClientIDToOpenIDConnectProvider',
    postActionAddClientIDToOpenIDConnectProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

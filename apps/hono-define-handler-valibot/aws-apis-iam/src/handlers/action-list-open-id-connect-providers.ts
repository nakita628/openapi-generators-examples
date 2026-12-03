import { Hono } from 'hono'
import {
  getActionListOpenIDConnectProvidersHandler,
  postActionListOpenIDConnectProvidersHandler,
} from '../routes'

export const actionListOpenIdConnectProvidersHandler = new Hono()
  .get(
    '/#Action=ListOpenIDConnectProviders',
    getActionListOpenIDConnectProvidersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListOpenIDConnectProviders',
    postActionListOpenIDConnectProvidersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

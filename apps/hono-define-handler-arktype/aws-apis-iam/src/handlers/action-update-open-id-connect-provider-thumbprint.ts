import { Hono } from 'hono'
import {
  getActionUpdateOpenIDConnectProviderThumbprintHandler,
  postActionUpdateOpenIDConnectProviderThumbprintHandler,
} from '../routes'

export const actionUpdateOpenIdConnectProviderThumbprintHandler = new Hono()
  .get(
    '/#Action=UpdateOpenIDConnectProviderThumbprint',
    getActionUpdateOpenIDConnectProviderThumbprintHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateOpenIDConnectProviderThumbprint',
    postActionUpdateOpenIDConnectProviderThumbprintHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

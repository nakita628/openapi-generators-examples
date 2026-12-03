import { Hono } from 'hono'
import {
  getActionListOpenIDConnectProviderTagsHandler,
  postActionListOpenIDConnectProviderTagsHandler,
} from '../routes'

export const actionListOpenIdConnectProviderTagsHandler = new Hono()
  .get(
    '/#Action=ListOpenIDConnectProviderTags',
    getActionListOpenIDConnectProviderTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListOpenIDConnectProviderTags',
    postActionListOpenIDConnectProviderTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

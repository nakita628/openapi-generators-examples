import { Hono } from 'hono'
import {
  getActionListSAMLProviderTagsHandler,
  postActionListSAMLProviderTagsHandler,
} from '../routes'

export const actionListSamlProviderTagsHandler = new Hono()
  .get(
    '/#Action=ListSAMLProviderTags',
    getActionListSAMLProviderTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListSAMLProviderTags',
    postActionListSAMLProviderTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

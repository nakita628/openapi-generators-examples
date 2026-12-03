import { Hono } from 'hono'
import { getActionListSAMLProvidersHandler, postActionListSAMLProvidersHandler } from '../routes'

export const actionListSamlProvidersHandler = new Hono()
  .get(
    '/#Action=ListSAMLProviders',
    getActionListSAMLProvidersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListSAMLProviders',
    postActionListSAMLProvidersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

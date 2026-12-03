import { Hono } from 'hono'
import { getActionCreateSAMLProviderHandler, postActionCreateSAMLProviderHandler } from '../routes'

export const actionCreateSamlProviderHandler = new Hono()
  .get(
    '/#Action=CreateSAMLProvider',
    getActionCreateSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSAMLProvider',
    postActionCreateSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

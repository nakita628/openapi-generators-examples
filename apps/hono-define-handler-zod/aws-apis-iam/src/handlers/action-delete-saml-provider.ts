import { Hono } from 'hono'
import { getActionDeleteSAMLProviderHandler, postActionDeleteSAMLProviderHandler } from '../routes'

export const actionDeleteSamlProviderHandler = new Hono()
  .get(
    '/#Action=DeleteSAMLProvider',
    getActionDeleteSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSAMLProvider',
    postActionDeleteSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

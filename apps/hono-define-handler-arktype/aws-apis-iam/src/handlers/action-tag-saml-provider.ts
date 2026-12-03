import { Hono } from 'hono'
import { getActionTagSAMLProviderHandler, postActionTagSAMLProviderHandler } from '../routes'

export const actionTagSamlProviderHandler = new Hono()
  .get(
    '/#Action=TagSAMLProvider',
    getActionTagSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TagSAMLProvider',
    postActionTagSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getActionGetSAMLProviderHandler, postActionGetSAMLProviderHandler } from '../routes'

export const actionGetSamlProviderHandler = new Hono()
  .get(
    '/#Action=GetSAMLProvider',
    getActionGetSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSAMLProvider',
    postActionGetSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

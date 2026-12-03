import { Hono } from 'hono'
import { getActionUntagSAMLProviderHandler, postActionUntagSAMLProviderHandler } from '../routes'

export const actionUntagSamlProviderHandler = new Hono()
  .get(
    '/#Action=UntagSAMLProvider',
    getActionUntagSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UntagSAMLProvider',
    postActionUntagSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

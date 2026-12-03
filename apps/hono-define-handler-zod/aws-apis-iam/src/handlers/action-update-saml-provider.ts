import { Hono } from 'hono'
import { getActionUpdateSAMLProviderHandler, postActionUpdateSAMLProviderHandler } from '../routes'

export const actionUpdateSamlProviderHandler = new Hono()
  .get(
    '/#Action=UpdateSAMLProvider',
    getActionUpdateSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateSAMLProvider',
    postActionUpdateSAMLProviderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

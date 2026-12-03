import { Hono } from 'hono'
import { getSamlMetadataHandler, postSamlAcsHandler } from '../routes'

export const samlHandler = new Hono()
  .get(
    '/saml/metadata',
    getSamlMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/saml/acs',
    postSamlAcsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

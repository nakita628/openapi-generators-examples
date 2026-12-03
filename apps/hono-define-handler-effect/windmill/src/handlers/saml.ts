import { Hono } from 'hono'
import { postSamlTestMetadataHandler } from '../routes'

export const samlHandler = new Hono().post(
  '/saml/test_metadata',
  postSamlTestMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postUpdateIdentityProviderConfigurationHandler } from '../routes'

export const updateIdentityProviderConfigurationHandler = new Hono().post(
  '/updateIdentityProviderConfiguration',
  postUpdateIdentityProviderConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

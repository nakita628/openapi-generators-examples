import { Hono } from 'hono'
import { postDescribeIdentityProviderConfigurationHandler } from '../routes'

export const describeIdentityProviderConfigurationHandler = new Hono().post(
  '/describeIdentityProviderConfiguration',
  postDescribeIdentityProviderConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

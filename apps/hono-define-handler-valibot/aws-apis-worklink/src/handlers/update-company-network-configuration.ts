import { Hono } from 'hono'
import { postUpdateCompanyNetworkConfigurationHandler } from '../routes'

export const updateCompanyNetworkConfigurationHandler = new Hono().post(
  '/updateCompanyNetworkConfiguration',
  postUpdateCompanyNetworkConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postDescribeCompanyNetworkConfigurationHandler } from '../routes'

export const describeCompanyNetworkConfigurationHandler = new Hono().post(
  '/describeCompanyNetworkConfiguration',
  postDescribeCompanyNetworkConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

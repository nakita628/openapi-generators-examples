import { Hono } from 'hono'
import {
  getActionCreateVpcEndpointServiceConfigurationHandler,
  postActionCreateVpcEndpointServiceConfigurationHandler,
} from '../routes'

export const actionCreateVpcEndpointServiceConfigurationHandler = new Hono()
  .get(
    '/#Action=CreateVpcEndpointServiceConfiguration',
    getActionCreateVpcEndpointServiceConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVpcEndpointServiceConfiguration',
    postActionCreateVpcEndpointServiceConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getActionModifyVpcEndpointServiceConfigurationHandler,
  postActionModifyVpcEndpointServiceConfigurationHandler,
} from '../routes'

export const actionModifyVpcEndpointServiceConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpointServiceConfiguration',
    getActionModifyVpcEndpointServiceConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpcEndpointServiceConfiguration',
    postActionModifyVpcEndpointServiceConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

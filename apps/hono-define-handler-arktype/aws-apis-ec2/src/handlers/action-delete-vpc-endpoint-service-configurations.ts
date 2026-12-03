import { Hono } from 'hono'
import {
  getActionDeleteVpcEndpointServiceConfigurationsHandler,
  postActionDeleteVpcEndpointServiceConfigurationsHandler,
} from '../routes'

export const actionDeleteVpcEndpointServiceConfigurationsHandler = new Hono()
  .get(
    '/#Action=DeleteVpcEndpointServiceConfigurations',
    getActionDeleteVpcEndpointServiceConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVpcEndpointServiceConfigurations',
    postActionDeleteVpcEndpointServiceConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

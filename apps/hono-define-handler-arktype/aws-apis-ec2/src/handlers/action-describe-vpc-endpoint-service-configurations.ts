import { Hono } from 'hono'
import {
  getActionDescribeVpcEndpointServiceConfigurationsHandler,
  postActionDescribeVpcEndpointServiceConfigurationsHandler,
} from '../routes'

export const actionDescribeVpcEndpointServiceConfigurationsHandler = new Hono()
  .get(
    '/#Action=DescribeVpcEndpointServiceConfigurations',
    getActionDescribeVpcEndpointServiceConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcEndpointServiceConfigurations',
    postActionDescribeVpcEndpointServiceConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getActionDescribeVpcEndpointConnectionNotificationsHandler,
  postActionDescribeVpcEndpointConnectionNotificationsHandler,
} from '../routes'

export const actionDescribeVpcEndpointConnectionNotificationsHandler = new Hono()
  .get(
    '/#Action=DescribeVpcEndpointConnectionNotifications',
    getActionDescribeVpcEndpointConnectionNotificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeVpcEndpointConnectionNotifications',
    postActionDescribeVpcEndpointConnectionNotificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

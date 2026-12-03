import { Hono } from 'hono'
import {
  getActionCreateVpcEndpointConnectionNotificationHandler,
  postActionCreateVpcEndpointConnectionNotificationHandler,
} from '../routes'

export const actionCreateVpcEndpointConnectionNotificationHandler = new Hono()
  .get(
    '/#Action=CreateVpcEndpointConnectionNotification',
    getActionCreateVpcEndpointConnectionNotificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVpcEndpointConnectionNotification',
    postActionCreateVpcEndpointConnectionNotificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

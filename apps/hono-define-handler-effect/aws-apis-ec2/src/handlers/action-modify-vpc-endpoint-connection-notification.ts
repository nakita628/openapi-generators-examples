import { Hono } from 'hono'
import {
  getActionModifyVpcEndpointConnectionNotificationHandler,
  postActionModifyVpcEndpointConnectionNotificationHandler,
} from '../routes'

export const actionModifyVpcEndpointConnectionNotificationHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpointConnectionNotification',
    getActionModifyVpcEndpointConnectionNotificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpcEndpointConnectionNotification',
    postActionModifyVpcEndpointConnectionNotificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

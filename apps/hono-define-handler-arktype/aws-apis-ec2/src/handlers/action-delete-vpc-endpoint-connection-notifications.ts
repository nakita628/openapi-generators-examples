import { Hono } from 'hono'
import {
  getActionDeleteVpcEndpointConnectionNotificationsHandler,
  postActionDeleteVpcEndpointConnectionNotificationsHandler,
} from '../routes'

export const actionDeleteVpcEndpointConnectionNotificationsHandler = new Hono()
  .get(
    '/#Action=DeleteVpcEndpointConnectionNotifications',
    getActionDeleteVpcEndpointConnectionNotificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVpcEndpointConnectionNotifications',
    postActionDeleteVpcEndpointConnectionNotificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

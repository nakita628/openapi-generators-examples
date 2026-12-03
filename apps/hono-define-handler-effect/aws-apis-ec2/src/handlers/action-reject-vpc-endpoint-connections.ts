import { Hono } from 'hono'
import {
  getActionRejectVpcEndpointConnectionsHandler,
  postActionRejectVpcEndpointConnectionsHandler,
} from '../routes'

export const actionRejectVpcEndpointConnectionsHandler = new Hono()
  .get(
    '/#Action=RejectVpcEndpointConnections',
    getActionRejectVpcEndpointConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RejectVpcEndpointConnections',
    postActionRejectVpcEndpointConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

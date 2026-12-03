import { Hono } from 'hono'
import {
  getActionAcceptVpcEndpointConnectionsHandler,
  postActionAcceptVpcEndpointConnectionsHandler,
} from '../routes'

export const actionAcceptVpcEndpointConnectionsHandler = new Hono()
  .get(
    '/#Action=AcceptVpcEndpointConnections',
    getActionAcceptVpcEndpointConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AcceptVpcEndpointConnections',
    postActionAcceptVpcEndpointConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

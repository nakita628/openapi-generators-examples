import { Hono } from 'hono'
import {
  getActionDeregisterTransitGatewayMulticastGroupSourcesHandler,
  postActionDeregisterTransitGatewayMulticastGroupSourcesHandler,
} from '../routes'

export const actionDeregisterTransitGatewayMulticastGroupSourcesHandler = new Hono()
  .get(
    '/#Action=DeregisterTransitGatewayMulticastGroupSources',
    getActionDeregisterTransitGatewayMulticastGroupSourcesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=DeregisterTransitGatewayMulticastGroupSources',
    postActionDeregisterTransitGatewayMulticastGroupSourcesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )

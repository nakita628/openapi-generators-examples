import { Hono } from 'hono'
import {
  getActionRegisterTransitGatewayMulticastGroupSourcesHandler,
  postActionRegisterTransitGatewayMulticastGroupSourcesHandler,
} from '../routes'

export const actionRegisterTransitGatewayMulticastGroupSourcesHandler = new Hono()
  .get(
    '/#Action=RegisterTransitGatewayMulticastGroupSources',
    getActionRegisterTransitGatewayMulticastGroupSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RegisterTransitGatewayMulticastGroupSources',
    postActionRegisterTransitGatewayMulticastGroupSourcesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )

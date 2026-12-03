import { Hono } from 'hono'
import {
  getActionRejectTransitGatewayMulticastDomainAssociationsHandler,
  postActionRejectTransitGatewayMulticastDomainAssociationsHandler,
} from '../routes'

export const actionRejectTransitGatewayMulticastDomainAssociationsHandler = new Hono()
  .get(
    '/#Action=RejectTransitGatewayMulticastDomainAssociations',
    getActionRejectTransitGatewayMulticastDomainAssociationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=RejectTransitGatewayMulticastDomainAssociations',
    postActionRejectTransitGatewayMulticastDomainAssociationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )

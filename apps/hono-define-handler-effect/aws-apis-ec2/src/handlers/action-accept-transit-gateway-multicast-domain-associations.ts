import { Hono } from 'hono'
import {
  getActionAcceptTransitGatewayMulticastDomainAssociationsHandler,
  postActionAcceptTransitGatewayMulticastDomainAssociationsHandler,
} from '../routes'

export const actionAcceptTransitGatewayMulticastDomainAssociationsHandler = new Hono()
  .get(
    '/#Action=AcceptTransitGatewayMulticastDomainAssociations',
    getActionAcceptTransitGatewayMulticastDomainAssociationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=AcceptTransitGatewayMulticastDomainAssociations',
    postActionAcceptTransitGatewayMulticastDomainAssociationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )

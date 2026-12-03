import { Hono } from 'hono'
import {
  getActionGetTransitGatewayMulticastDomainAssociationsHandler,
  postActionGetTransitGatewayMulticastDomainAssociationsHandler,
} from '../routes'

export const actionGetTransitGatewayMulticastDomainAssociationsHandler = new Hono()
  .get(
    '/#Action=GetTransitGatewayMulticastDomainAssociations',
    getActionGetTransitGatewayMulticastDomainAssociationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=GetTransitGatewayMulticastDomainAssociations',
    postActionGetTransitGatewayMulticastDomainAssociationsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )

import { Hono } from 'hono'
import {
  getActionAssociateTransitGatewayMulticastDomainHandler,
  postActionAssociateTransitGatewayMulticastDomainHandler,
} from '../routes'

export const actionAssociateTransitGatewayMulticastDomainHandler = new Hono()
  .get(
    '/#Action=AssociateTransitGatewayMulticastDomain',
    getActionAssociateTransitGatewayMulticastDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateTransitGatewayMulticastDomain',
    postActionAssociateTransitGatewayMulticastDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getActionDisassociateTransitGatewayMulticastDomainHandler,
  postActionDisassociateTransitGatewayMulticastDomainHandler,
} from '../routes'

export const actionDisassociateTransitGatewayMulticastDomainHandler = new Hono()
  .get(
    '/#Action=DisassociateTransitGatewayMulticastDomain',
    getActionDisassociateTransitGatewayMulticastDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateTransitGatewayMulticastDomain',
    postActionDisassociateTransitGatewayMulticastDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

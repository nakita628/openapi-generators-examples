import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayMulticastDomainHandler,
  postActionDeleteTransitGatewayMulticastDomainHandler,
} from '../routes'

export const actionDeleteTransitGatewayMulticastDomainHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayMulticastDomain',
    getActionDeleteTransitGatewayMulticastDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayMulticastDomain',
    postActionDeleteTransitGatewayMulticastDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

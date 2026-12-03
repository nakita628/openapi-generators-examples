import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayMulticastDomainHandler,
  postActionCreateTransitGatewayMulticastDomainHandler,
} from '../routes'

export const actionCreateTransitGatewayMulticastDomainHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayMulticastDomain',
    getActionCreateTransitGatewayMulticastDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayMulticastDomain',
    postActionCreateTransitGatewayMulticastDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

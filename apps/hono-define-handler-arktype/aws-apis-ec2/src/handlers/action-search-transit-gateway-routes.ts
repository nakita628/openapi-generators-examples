import { Hono } from 'hono'
import {
  getActionSearchTransitGatewayRoutesHandler,
  postActionSearchTransitGatewayRoutesHandler,
} from '../routes'

export const actionSearchTransitGatewayRoutesHandler = new Hono()
  .get(
    '/#Action=SearchTransitGatewayRoutes',
    getActionSearchTransitGatewayRoutesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SearchTransitGatewayRoutes',
    postActionSearchTransitGatewayRoutesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

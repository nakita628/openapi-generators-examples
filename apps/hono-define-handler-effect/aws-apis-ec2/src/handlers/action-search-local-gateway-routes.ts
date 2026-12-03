import { Hono } from 'hono'
import {
  getActionSearchLocalGatewayRoutesHandler,
  postActionSearchLocalGatewayRoutesHandler,
} from '../routes'

export const actionSearchLocalGatewayRoutesHandler = new Hono()
  .get(
    '/#Action=SearchLocalGatewayRoutes',
    getActionSearchLocalGatewayRoutesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SearchLocalGatewayRoutes',
    postActionSearchLocalGatewayRoutesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

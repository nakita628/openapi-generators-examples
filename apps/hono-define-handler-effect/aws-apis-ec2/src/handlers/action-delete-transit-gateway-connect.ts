import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayConnectHandler,
  postActionDeleteTransitGatewayConnectHandler,
} from '../routes'

export const actionDeleteTransitGatewayConnectHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayConnect',
    getActionDeleteTransitGatewayConnectHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayConnect',
    postActionDeleteTransitGatewayConnectHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

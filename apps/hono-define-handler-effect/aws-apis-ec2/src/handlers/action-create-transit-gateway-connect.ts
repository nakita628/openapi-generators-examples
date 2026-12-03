import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayConnectHandler,
  postActionCreateTransitGatewayConnectHandler,
} from '../routes'

export const actionCreateTransitGatewayConnectHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayConnect',
    getActionCreateTransitGatewayConnectHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayConnect',
    postActionCreateTransitGatewayConnectHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

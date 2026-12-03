import { Hono } from 'hono'
import {
  getActionModifyTransitGatewayHandler,
  postActionModifyTransitGatewayHandler,
} from '../routes'

export const actionModifyTransitGatewayHandler = new Hono()
  .get(
    '/#Action=ModifyTransitGateway',
    getActionModifyTransitGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyTransitGateway',
    postActionModifyTransitGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

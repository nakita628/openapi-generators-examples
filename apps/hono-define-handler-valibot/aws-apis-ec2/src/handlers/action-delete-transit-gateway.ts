import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayHandler,
  postActionDeleteTransitGatewayHandler,
} from '../routes'

export const actionDeleteTransitGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGateway',
    getActionDeleteTransitGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGateway',
    postActionDeleteTransitGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

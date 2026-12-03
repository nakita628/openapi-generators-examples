import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayHandler,
  postActionCreateTransitGatewayHandler,
} from '../routes'

export const actionCreateTransitGatewayHandler = new Hono()
  .get(
    '/#Action=CreateTransitGateway',
    getActionCreateTransitGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGateway',
    postActionCreateTransitGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getActionCreateCarrierGatewayHandler,
  postActionCreateCarrierGatewayHandler,
} from '../routes'

export const actionCreateCarrierGatewayHandler = new Hono()
  .get(
    '/#Action=CreateCarrierGateway',
    getActionCreateCarrierGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCarrierGateway',
    postActionCreateCarrierGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

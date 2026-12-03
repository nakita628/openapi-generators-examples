import { Hono } from 'hono'
import {
  getActionDeleteCarrierGatewayHandler,
  postActionDeleteCarrierGatewayHandler,
} from '../routes'

export const actionDeleteCarrierGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteCarrierGateway',
    getActionDeleteCarrierGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCarrierGateway',
    postActionDeleteCarrierGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

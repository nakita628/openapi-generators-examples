import { Hono } from 'hono'
import {
  getActionDeleteCustomerGatewayHandler,
  postActionDeleteCustomerGatewayHandler,
} from '../routes'

export const actionDeleteCustomerGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteCustomerGateway',
    getActionDeleteCustomerGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCustomerGateway',
    postActionDeleteCustomerGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

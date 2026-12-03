import { Hono } from 'hono'
import {
  getActionCreateCustomerGatewayHandler,
  postActionCreateCustomerGatewayHandler,
} from '../routes'

export const actionCreateCustomerGatewayHandler = new Hono()
  .get(
    '/#Action=CreateCustomerGateway',
    getActionCreateCustomerGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCustomerGateway',
    postActionCreateCustomerGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

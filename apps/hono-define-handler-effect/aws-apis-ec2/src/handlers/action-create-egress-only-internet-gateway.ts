import { Hono } from 'hono'
import {
  getActionCreateEgressOnlyInternetGatewayHandler,
  postActionCreateEgressOnlyInternetGatewayHandler,
} from '../routes'

export const actionCreateEgressOnlyInternetGatewayHandler = new Hono()
  .get(
    '/#Action=CreateEgressOnlyInternetGateway',
    getActionCreateEgressOnlyInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateEgressOnlyInternetGateway',
    postActionCreateEgressOnlyInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

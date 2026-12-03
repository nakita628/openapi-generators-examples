import { Hono } from 'hono'
import {
  getActionDeleteEgressOnlyInternetGatewayHandler,
  postActionDeleteEgressOnlyInternetGatewayHandler,
} from '../routes'

export const actionDeleteEgressOnlyInternetGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteEgressOnlyInternetGateway',
    getActionDeleteEgressOnlyInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteEgressOnlyInternetGateway',
    postActionDeleteEgressOnlyInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

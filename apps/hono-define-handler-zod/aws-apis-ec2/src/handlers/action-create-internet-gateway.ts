import { Hono } from 'hono'
import {
  getActionCreateInternetGatewayHandler,
  postActionCreateInternetGatewayHandler,
} from '../routes'

export const actionCreateInternetGatewayHandler = new Hono()
  .get(
    '/#Action=CreateInternetGateway',
    getActionCreateInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateInternetGateway',
    postActionCreateInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

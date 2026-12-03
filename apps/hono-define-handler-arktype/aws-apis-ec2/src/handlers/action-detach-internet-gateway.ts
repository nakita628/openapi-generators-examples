import { Hono } from 'hono'
import {
  getActionDetachInternetGatewayHandler,
  postActionDetachInternetGatewayHandler,
} from '../routes'

export const actionDetachInternetGatewayHandler = new Hono()
  .get(
    '/#Action=DetachInternetGateway',
    getActionDetachInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachInternetGateway',
    postActionDetachInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

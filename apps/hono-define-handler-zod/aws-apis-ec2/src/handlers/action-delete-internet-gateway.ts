import { Hono } from 'hono'
import {
  getActionDeleteInternetGatewayHandler,
  postActionDeleteInternetGatewayHandler,
} from '../routes'

export const actionDeleteInternetGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteInternetGateway',
    getActionDeleteInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteInternetGateway',
    postActionDeleteInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

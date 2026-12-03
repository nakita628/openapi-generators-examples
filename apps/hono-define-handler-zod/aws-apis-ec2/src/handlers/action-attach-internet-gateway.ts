import { Hono } from 'hono'
import {
  getActionAttachInternetGatewayHandler,
  postActionAttachInternetGatewayHandler,
} from '../routes'

export const actionAttachInternetGatewayHandler = new Hono()
  .get(
    '/#Action=AttachInternetGateway',
    getActionAttachInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachInternetGateway',
    postActionAttachInternetGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

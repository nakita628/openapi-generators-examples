import { Hono } from 'hono'
import {
  getActionDeleteDBProxyEndpointHandler,
  postActionDeleteDBProxyEndpointHandler,
} from '../routes'

export const actionDeleteDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteDBProxyEndpoint',
    getActionDeleteDBProxyEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBProxyEndpoint',
    postActionDeleteDBProxyEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

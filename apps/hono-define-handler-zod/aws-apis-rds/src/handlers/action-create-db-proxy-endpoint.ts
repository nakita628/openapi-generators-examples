import { Hono } from 'hono'
import {
  getActionCreateDBProxyEndpointHandler,
  postActionCreateDBProxyEndpointHandler,
} from '../routes'

export const actionCreateDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=CreateDBProxyEndpoint',
    getActionCreateDBProxyEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBProxyEndpoint',
    postActionCreateDBProxyEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

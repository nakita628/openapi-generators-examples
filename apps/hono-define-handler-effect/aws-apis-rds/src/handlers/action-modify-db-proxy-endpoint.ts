import { Hono } from 'hono'
import {
  getActionModifyDBProxyEndpointHandler,
  postActionModifyDBProxyEndpointHandler,
} from '../routes'

export const actionModifyDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxyEndpoint',
    getActionModifyDBProxyEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBProxyEndpoint',
    postActionModifyDBProxyEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

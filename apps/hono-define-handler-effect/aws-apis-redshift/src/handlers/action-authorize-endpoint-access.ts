import { Hono } from 'hono'
import {
  getActionAuthorizeEndpointAccessHandler,
  postActionAuthorizeEndpointAccessHandler,
} from '../routes'

export const actionAuthorizeEndpointAccessHandler = new Hono()
  .get(
    '/#Action=AuthorizeEndpointAccess',
    getActionAuthorizeEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AuthorizeEndpointAccess',
    postActionAuthorizeEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

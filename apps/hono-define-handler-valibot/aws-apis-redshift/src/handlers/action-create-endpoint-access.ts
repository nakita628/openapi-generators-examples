import { Hono } from 'hono'
import {
  getActionCreateEndpointAccessHandler,
  postActionCreateEndpointAccessHandler,
} from '../routes'

export const actionCreateEndpointAccessHandler = new Hono()
  .get(
    '/#Action=CreateEndpointAccess',
    getActionCreateEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateEndpointAccess',
    postActionCreateEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

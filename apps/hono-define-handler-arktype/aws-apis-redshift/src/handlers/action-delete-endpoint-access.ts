import { Hono } from 'hono'
import {
  getActionDeleteEndpointAccessHandler,
  postActionDeleteEndpointAccessHandler,
} from '../routes'

export const actionDeleteEndpointAccessHandler = new Hono()
  .get(
    '/#Action=DeleteEndpointAccess',
    getActionDeleteEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteEndpointAccess',
    postActionDeleteEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

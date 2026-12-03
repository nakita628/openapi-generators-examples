import { Hono } from 'hono'
import {
  getActionModifyEndpointAccessHandler,
  postActionModifyEndpointAccessHandler,
} from '../routes'

export const actionModifyEndpointAccessHandler = new Hono()
  .get(
    '/#Action=ModifyEndpointAccess',
    getActionModifyEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyEndpointAccess',
    postActionModifyEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

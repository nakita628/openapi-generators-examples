import { Hono } from 'hono'
import {
  getActionRevokeEndpointAccessHandler,
  postActionRevokeEndpointAccessHandler,
} from '../routes'

export const actionRevokeEndpointAccessHandler = new Hono()
  .get(
    '/#Action=RevokeEndpointAccess',
    getActionRevokeEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RevokeEndpointAccess',
    postActionRevokeEndpointAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

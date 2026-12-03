import { Hono } from 'hono'
import {
  getActionModifyVerifiedAccessEndpointHandler,
  postActionModifyVerifiedAccessEndpointHandler,
} from '../routes'

export const actionModifyVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessEndpoint',
    getActionModifyVerifiedAccessEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVerifiedAccessEndpoint',
    postActionModifyVerifiedAccessEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

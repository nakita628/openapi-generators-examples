import { Hono } from 'hono'
import {
  getActionDeleteVerifiedAccessEndpointHandler,
  postActionDeleteVerifiedAccessEndpointHandler,
} from '../routes'

export const actionDeleteVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessEndpoint',
    getActionDeleteVerifiedAccessEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVerifiedAccessEndpoint',
    postActionDeleteVerifiedAccessEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

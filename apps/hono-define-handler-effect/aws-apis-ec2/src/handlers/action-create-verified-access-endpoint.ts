import { Hono } from 'hono'
import {
  getActionCreateVerifiedAccessEndpointHandler,
  postActionCreateVerifiedAccessEndpointHandler,
} from '../routes'

export const actionCreateVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessEndpoint',
    getActionCreateVerifiedAccessEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVerifiedAccessEndpoint',
    postActionCreateVerifiedAccessEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

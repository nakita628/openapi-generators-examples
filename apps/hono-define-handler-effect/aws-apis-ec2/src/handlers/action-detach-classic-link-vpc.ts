import { Hono } from 'hono'
import {
  getActionDetachClassicLinkVpcHandler,
  postActionDetachClassicLinkVpcHandler,
} from '../routes'

export const actionDetachClassicLinkVpcHandler = new Hono()
  .get(
    '/#Action=DetachClassicLinkVpc',
    getActionDetachClassicLinkVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachClassicLinkVpc',
    postActionDetachClassicLinkVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

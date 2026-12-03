import { Hono } from 'hono'
import {
  getActionAttachClassicLinkVpcHandler,
  postActionAttachClassicLinkVpcHandler,
} from '../routes'

export const actionAttachClassicLinkVpcHandler = new Hono()
  .get(
    '/#Action=AttachClassicLinkVpc',
    getActionAttachClassicLinkVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachClassicLinkVpc',
    postActionAttachClassicLinkVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

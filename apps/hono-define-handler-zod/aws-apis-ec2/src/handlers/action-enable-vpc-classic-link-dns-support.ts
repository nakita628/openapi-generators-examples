import { Hono } from 'hono'
import {
  getActionEnableVpcClassicLinkDnsSupportHandler,
  postActionEnableVpcClassicLinkDnsSupportHandler,
} from '../routes'

export const actionEnableVpcClassicLinkDnsSupportHandler = new Hono()
  .get(
    '/#Action=EnableVpcClassicLinkDnsSupport',
    getActionEnableVpcClassicLinkDnsSupportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableVpcClassicLinkDnsSupport',
    postActionEnableVpcClassicLinkDnsSupportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

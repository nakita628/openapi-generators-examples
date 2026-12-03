import { Hono } from 'hono'
import {
  getActionDisableVpcClassicLinkDnsSupportHandler,
  postActionDisableVpcClassicLinkDnsSupportHandler,
} from '../routes'

export const actionDisableVpcClassicLinkDnsSupportHandler = new Hono()
  .get(
    '/#Action=DisableVpcClassicLinkDnsSupport',
    getActionDisableVpcClassicLinkDnsSupportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableVpcClassicLinkDnsSupport',
    postActionDisableVpcClassicLinkDnsSupportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

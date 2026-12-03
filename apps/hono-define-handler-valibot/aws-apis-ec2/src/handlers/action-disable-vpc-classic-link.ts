import { Hono } from 'hono'
import {
  getActionDisableVpcClassicLinkHandler,
  postActionDisableVpcClassicLinkHandler,
} from '../routes'

export const actionDisableVpcClassicLinkHandler = new Hono()
  .get(
    '/#Action=DisableVpcClassicLink',
    getActionDisableVpcClassicLinkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableVpcClassicLink',
    postActionDisableVpcClassicLinkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

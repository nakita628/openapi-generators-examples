import { Hono } from 'hono'
import {
  getActionEnableVpcClassicLinkHandler,
  postActionEnableVpcClassicLinkHandler,
} from '../routes'

export const actionEnableVpcClassicLinkHandler = new Hono()
  .get(
    '/#Action=EnableVpcClassicLink',
    getActionEnableVpcClassicLinkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableVpcClassicLink',
    postActionEnableVpcClassicLinkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

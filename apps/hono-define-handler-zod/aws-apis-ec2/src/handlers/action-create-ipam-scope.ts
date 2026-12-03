import { Hono } from 'hono'
import { getActionCreateIpamScopeHandler, postActionCreateIpamScopeHandler } from '../routes'

export const actionCreateIpamScopeHandler = new Hono()
  .get(
    '/#Action=CreateIpamScope',
    getActionCreateIpamScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateIpamScope',
    postActionCreateIpamScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

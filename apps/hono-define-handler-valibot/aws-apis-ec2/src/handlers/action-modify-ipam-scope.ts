import { Hono } from 'hono'
import { getActionModifyIpamScopeHandler, postActionModifyIpamScopeHandler } from '../routes'

export const actionModifyIpamScopeHandler = new Hono()
  .get(
    '/#Action=ModifyIpamScope',
    getActionModifyIpamScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyIpamScope',
    postActionModifyIpamScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

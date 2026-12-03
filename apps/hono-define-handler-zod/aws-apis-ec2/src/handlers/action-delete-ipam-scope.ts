import { Hono } from 'hono'
import { getActionDeleteIpamScopeHandler, postActionDeleteIpamScopeHandler } from '../routes'

export const actionDeleteIpamScopeHandler = new Hono()
  .get(
    '/#Action=DeleteIpamScope',
    getActionDeleteIpamScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteIpamScope',
    postActionDeleteIpamScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getActionModifyIpamPoolHandler, postActionModifyIpamPoolHandler } from '../routes'

export const actionModifyIpamPoolHandler = new Hono()
  .get(
    '/#Action=ModifyIpamPool',
    getActionModifyIpamPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyIpamPool',
    postActionModifyIpamPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

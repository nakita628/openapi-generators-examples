import { Hono } from 'hono'
import { getActionDeleteIpamPoolHandler, postActionDeleteIpamPoolHandler } from '../routes'

export const actionDeleteIpamPoolHandler = new Hono()
  .get(
    '/#Action=DeleteIpamPool',
    getActionDeleteIpamPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteIpamPool',
    postActionDeleteIpamPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

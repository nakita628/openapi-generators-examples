import { Hono } from 'hono'
import { getActionCreateIpamPoolHandler, postActionCreateIpamPoolHandler } from '../routes'

export const actionCreateIpamPoolHandler = new Hono()
  .get(
    '/#Action=CreateIpamPool',
    getActionCreateIpamPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateIpamPool',
    postActionCreateIpamPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getActionCreateIpamHandler, postActionCreateIpamHandler } from '../routes'

export const actionCreateIpamHandler = new Hono()
  .get(
    '/#Action=CreateIpam',
    getActionCreateIpamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateIpam',
    postActionCreateIpamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

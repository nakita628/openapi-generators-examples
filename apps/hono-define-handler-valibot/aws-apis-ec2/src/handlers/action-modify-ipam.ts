import { Hono } from 'hono'
import { getActionModifyIpamHandler, postActionModifyIpamHandler } from '../routes'

export const actionModifyIpamHandler = new Hono()
  .get(
    '/#Action=ModifyIpam',
    getActionModifyIpamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyIpam',
    postActionModifyIpamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getActionDeleteIpamHandler, postActionDeleteIpamHandler } from '../routes'

export const actionDeleteIpamHandler = new Hono()
  .get(
    '/#Action=DeleteIpam',
    getActionDeleteIpamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteIpam',
    postActionDeleteIpamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

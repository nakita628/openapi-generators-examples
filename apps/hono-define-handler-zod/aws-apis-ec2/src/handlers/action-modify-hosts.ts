import { Hono } from 'hono'
import { getActionModifyHostsHandler, postActionModifyHostsHandler } from '../routes'

export const actionModifyHostsHandler = new Hono()
  .get(
    '/#Action=ModifyHosts',
    getActionModifyHostsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyHosts',
    postActionModifyHostsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

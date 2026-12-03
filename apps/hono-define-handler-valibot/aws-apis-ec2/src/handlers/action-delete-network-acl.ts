import { Hono } from 'hono'
import { getActionDeleteNetworkAclHandler, postActionDeleteNetworkAclHandler } from '../routes'

export const actionDeleteNetworkAclHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkAcl',
    getActionDeleteNetworkAclHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNetworkAcl',
    postActionDeleteNetworkAclHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

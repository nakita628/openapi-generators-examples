import { Hono } from 'hono'
import { getActionCreateNetworkAclHandler, postActionCreateNetworkAclHandler } from '../routes'

export const actionCreateNetworkAclHandler = new Hono()
  .get(
    '/#Action=CreateNetworkAcl',
    getActionCreateNetworkAclHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateNetworkAcl',
    postActionCreateNetworkAclHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

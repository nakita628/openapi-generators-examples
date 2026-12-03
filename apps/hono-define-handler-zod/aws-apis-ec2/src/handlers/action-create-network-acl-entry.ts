import { Hono } from 'hono'
import {
  getActionCreateNetworkAclEntryHandler,
  postActionCreateNetworkAclEntryHandler,
} from '../routes'

export const actionCreateNetworkAclEntryHandler = new Hono()
  .get(
    '/#Action=CreateNetworkAclEntry',
    getActionCreateNetworkAclEntryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateNetworkAclEntry',
    postActionCreateNetworkAclEntryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

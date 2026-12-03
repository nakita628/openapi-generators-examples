import { Hono } from 'hono'
import {
  getActionReplaceNetworkAclEntryHandler,
  postActionReplaceNetworkAclEntryHandler,
} from '../routes'

export const actionReplaceNetworkAclEntryHandler = new Hono()
  .get(
    '/#Action=ReplaceNetworkAclEntry',
    getActionReplaceNetworkAclEntryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReplaceNetworkAclEntry',
    postActionReplaceNetworkAclEntryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

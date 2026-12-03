import { Hono } from 'hono'
import {
  getActionDeleteNetworkAclEntryHandler,
  postActionDeleteNetworkAclEntryHandler,
} from '../routes'

export const actionDeleteNetworkAclEntryHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkAclEntry',
    getActionDeleteNetworkAclEntryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNetworkAclEntry',
    postActionDeleteNetworkAclEntryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

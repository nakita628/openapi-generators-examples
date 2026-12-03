import { Hono } from 'hono'
import {
  getActionFailoverGlobalReplicationGroupHandler,
  postActionFailoverGlobalReplicationGroupHandler,
} from '../routes'

export const actionFailoverGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=FailoverGlobalReplicationGroup',
    getActionFailoverGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=FailoverGlobalReplicationGroup',
    postActionFailoverGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getActionModifyGlobalReplicationGroupHandler,
  postActionModifyGlobalReplicationGroupHandler,
} from '../routes'

export const actionModifyGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=ModifyGlobalReplicationGroup',
    getActionModifyGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyGlobalReplicationGroup',
    postActionModifyGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

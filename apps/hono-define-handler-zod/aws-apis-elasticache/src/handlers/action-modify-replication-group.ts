import { Hono } from 'hono'
import {
  getActionModifyReplicationGroupHandler,
  postActionModifyReplicationGroupHandler,
} from '../routes'

export const actionModifyReplicationGroupHandler = new Hono()
  .get(
    '/#Action=ModifyReplicationGroup',
    getActionModifyReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyReplicationGroup',
    postActionModifyReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

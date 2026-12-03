import { Hono } from 'hono'
import {
  getActionCreateGlobalReplicationGroupHandler,
  postActionCreateGlobalReplicationGroupHandler,
} from '../routes'

export const actionCreateGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=CreateGlobalReplicationGroup',
    getActionCreateGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateGlobalReplicationGroup',
    postActionCreateGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

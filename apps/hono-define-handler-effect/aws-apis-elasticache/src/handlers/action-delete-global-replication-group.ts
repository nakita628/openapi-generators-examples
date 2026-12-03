import { Hono } from 'hono'
import {
  getActionDeleteGlobalReplicationGroupHandler,
  postActionDeleteGlobalReplicationGroupHandler,
} from '../routes'

export const actionDeleteGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=DeleteGlobalReplicationGroup',
    getActionDeleteGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteGlobalReplicationGroup',
    postActionDeleteGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

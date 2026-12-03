import { Hono } from 'hono'
import {
  getActionDeleteReplicationGroupHandler,
  postActionDeleteReplicationGroupHandler,
} from '../routes'

export const actionDeleteReplicationGroupHandler = new Hono()
  .get(
    '/#Action=DeleteReplicationGroup',
    getActionDeleteReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteReplicationGroup',
    postActionDeleteReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getActionCreateReplicationGroupHandler,
  postActionCreateReplicationGroupHandler,
} from '../routes'

export const actionCreateReplicationGroupHandler = new Hono()
  .get(
    '/#Action=CreateReplicationGroup',
    getActionCreateReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateReplicationGroup',
    postActionCreateReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

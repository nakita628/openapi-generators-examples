import { Hono } from 'hono'
import {
  getActionIncreaseNodeGroupsInGlobalReplicationGroupHandler,
  postActionIncreaseNodeGroupsInGlobalReplicationGroupHandler,
} from '../routes'

export const actionIncreaseNodeGroupsInGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    getActionIncreaseNodeGroupsInGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
    postActionIncreaseNodeGroupsInGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

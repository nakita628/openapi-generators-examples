import { Hono } from 'hono'
import {
  getActionDecreaseNodeGroupsInGlobalReplicationGroupHandler,
  postActionDecreaseNodeGroupsInGlobalReplicationGroupHandler,
} from '../routes'

export const actionDecreaseNodeGroupsInGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    getActionDecreaseNodeGroupsInGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    postActionDecreaseNodeGroupsInGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

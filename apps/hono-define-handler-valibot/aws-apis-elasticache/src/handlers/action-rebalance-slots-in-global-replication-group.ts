import { Hono } from 'hono'
import {
  getActionRebalanceSlotsInGlobalReplicationGroupHandler,
  postActionRebalanceSlotsInGlobalReplicationGroupHandler,
} from '../routes'

export const actionRebalanceSlotsInGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=RebalanceSlotsInGlobalReplicationGroup',
    getActionRebalanceSlotsInGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RebalanceSlotsInGlobalReplicationGroup',
    postActionRebalanceSlotsInGlobalReplicationGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

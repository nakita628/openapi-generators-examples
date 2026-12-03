import { Hono } from 'hono'
import {
  getActionModifyReplicationGroupShardConfigurationHandler,
  postActionModifyReplicationGroupShardConfigurationHandler,
} from '../routes'

export const actionModifyReplicationGroupShardConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyReplicationGroupShardConfiguration',
    getActionModifyReplicationGroupShardConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyReplicationGroupShardConfiguration',
    postActionModifyReplicationGroupShardConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

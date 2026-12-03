import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerRemoveRegionsFromReplicationHandler } from '../routes'

export const xAmzTargetSecretsmanagerRemoveRegionsFromReplicationHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication',
  postXAmzTargetSecretsmanagerRemoveRegionsFromReplicationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

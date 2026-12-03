import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerStopReplicationToReplicaHandler } from '../routes'

export const xAmzTargetSecretsmanagerStopReplicationToReplicaHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.StopReplicationToReplica',
  postXAmzTargetSecretsmanagerStopReplicationToReplicaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

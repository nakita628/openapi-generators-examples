import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerReplicateSecretToRegionsHandler } from '../routes'

export const xAmzTargetSecretsmanagerReplicateSecretToRegionsHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.ReplicateSecretToRegions',
  postXAmzTargetSecretsmanagerReplicateSecretToRegionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

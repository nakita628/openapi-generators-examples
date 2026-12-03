import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerListSecretVersionIdsHandler } from '../routes'

export const xAmzTargetSecretsmanagerListSecretVersionIdsHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.ListSecretVersionIds',
  postXAmzTargetSecretsmanagerListSecretVersionIdsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

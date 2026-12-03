import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerListSecretsHandler } from '../routes'

export const xAmzTargetSecretsmanagerListSecretsHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.ListSecrets',
  postXAmzTargetSecretsmanagerListSecretsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

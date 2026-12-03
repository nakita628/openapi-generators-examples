import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerDeleteSecretHandler } from '../routes'

export const xAmzTargetSecretsmanagerDeleteSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.DeleteSecret',
  postXAmzTargetSecretsmanagerDeleteSecretHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerCreateSecretHandler } from '../routes'

export const xAmzTargetSecretsmanagerCreateSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.CreateSecret',
  postXAmzTargetSecretsmanagerCreateSecretHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

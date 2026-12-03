import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerUpdateSecretHandler } from '../routes'

export const xAmzTargetSecretsmanagerUpdateSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.UpdateSecret',
  postXAmzTargetSecretsmanagerUpdateSecretHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

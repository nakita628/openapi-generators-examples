import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerRotateSecretHandler } from '../routes'

export const xAmzTargetSecretsmanagerRotateSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.RotateSecret',
  postXAmzTargetSecretsmanagerRotateSecretHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

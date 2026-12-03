import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerCancelRotateSecretHandler } from '../routes'

export const xAmzTargetSecretsmanagerCancelRotateSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.CancelRotateSecret',
  postXAmzTargetSecretsmanagerCancelRotateSecretHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

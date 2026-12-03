import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerRestoreSecretHandler } from '../routes'

export const xAmzTargetSecretsmanagerRestoreSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.RestoreSecret',
  postXAmzTargetSecretsmanagerRestoreSecretHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

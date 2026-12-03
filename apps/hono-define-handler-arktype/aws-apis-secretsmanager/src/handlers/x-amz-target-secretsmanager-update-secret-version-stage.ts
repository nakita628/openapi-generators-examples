import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerUpdateSecretVersionStageHandler } from '../routes'

export const xAmzTargetSecretsmanagerUpdateSecretVersionStageHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.UpdateSecretVersionStage',
  postXAmzTargetSecretsmanagerUpdateSecretVersionStageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

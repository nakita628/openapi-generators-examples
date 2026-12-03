import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerGetSecretValueHandler } from '../routes'

export const xAmzTargetSecretsmanagerGetSecretValueHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.GetSecretValue',
  postXAmzTargetSecretsmanagerGetSecretValueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

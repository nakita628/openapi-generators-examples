import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerPutSecretValueHandler } from '../routes'

export const xAmzTargetSecretsmanagerPutSecretValueHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.PutSecretValue',
  postXAmzTargetSecretsmanagerPutSecretValueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

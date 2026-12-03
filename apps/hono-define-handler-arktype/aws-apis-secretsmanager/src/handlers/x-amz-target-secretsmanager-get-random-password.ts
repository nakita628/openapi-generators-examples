import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerGetRandomPasswordHandler } from '../routes'

export const xAmzTargetSecretsmanagerGetRandomPasswordHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.GetRandomPassword',
  postXAmzTargetSecretsmanagerGetRandomPasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

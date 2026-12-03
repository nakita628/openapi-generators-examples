import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerPutResourcePolicyHandler } from '../routes'

export const xAmzTargetSecretsmanagerPutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.PutResourcePolicy',
  postXAmzTargetSecretsmanagerPutResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

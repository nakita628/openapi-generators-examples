import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerDeleteResourcePolicyHandler } from '../routes'

export const xAmzTargetSecretsmanagerDeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.DeleteResourcePolicy',
  postXAmzTargetSecretsmanagerDeleteResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

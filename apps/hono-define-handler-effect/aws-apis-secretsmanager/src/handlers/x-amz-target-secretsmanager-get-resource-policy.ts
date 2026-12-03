import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerGetResourcePolicyHandler } from '../routes'

export const xAmzTargetSecretsmanagerGetResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.GetResourcePolicy',
  postXAmzTargetSecretsmanagerGetResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

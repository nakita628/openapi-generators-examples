import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerValidateResourcePolicyHandler } from '../routes'

export const xAmzTargetSecretsmanagerValidateResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.ValidateResourcePolicy',
  postXAmzTargetSecretsmanagerValidateResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

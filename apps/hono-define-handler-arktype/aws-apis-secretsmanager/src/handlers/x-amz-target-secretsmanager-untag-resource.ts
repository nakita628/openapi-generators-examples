import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerUntagResourceHandler } from '../routes'

export const xAmzTargetSecretsmanagerUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.UntagResource',
  postXAmzTargetSecretsmanagerUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

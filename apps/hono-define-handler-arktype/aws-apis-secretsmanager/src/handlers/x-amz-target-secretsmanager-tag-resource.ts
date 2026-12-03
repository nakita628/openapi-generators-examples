import { Hono } from 'hono'
import { postXAmzTargetSecretsmanagerTagResourceHandler } from '../routes'

export const xAmzTargetSecretsmanagerTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.TagResource',
  postXAmzTargetSecretsmanagerTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

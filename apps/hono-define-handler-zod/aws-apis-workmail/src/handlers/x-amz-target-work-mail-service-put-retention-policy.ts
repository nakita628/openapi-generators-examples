import { Hono } from 'hono'
import { postXAmzTargetWorkMailServicePutRetentionPolicyHandler } from '../routes'

export const xAmzTargetWorkMailServicePutRetentionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutRetentionPolicy',
  postXAmzTargetWorkMailServicePutRetentionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

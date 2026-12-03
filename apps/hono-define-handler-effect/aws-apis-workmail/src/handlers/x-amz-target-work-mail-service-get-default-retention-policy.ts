import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceGetDefaultRetentionPolicyHandler } from '../routes'

export const xAmzTargetWorkMailServiceGetDefaultRetentionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy',
  postXAmzTargetWorkMailServiceGetDefaultRetentionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

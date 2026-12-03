import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteRetentionPolicyHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteRetentionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteRetentionPolicy',
  postXAmzTargetWorkMailServiceDeleteRetentionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

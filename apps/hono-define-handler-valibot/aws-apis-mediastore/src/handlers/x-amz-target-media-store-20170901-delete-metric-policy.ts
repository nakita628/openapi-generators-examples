import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901DeleteMetricPolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901DeleteMetricPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy',
  postXAmzTargetMediaStore20170901DeleteMetricPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

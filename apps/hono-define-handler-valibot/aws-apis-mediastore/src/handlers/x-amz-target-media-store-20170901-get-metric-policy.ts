import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901GetMetricPolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901GetMetricPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.GetMetricPolicy',
  postXAmzTargetMediaStore20170901GetMetricPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

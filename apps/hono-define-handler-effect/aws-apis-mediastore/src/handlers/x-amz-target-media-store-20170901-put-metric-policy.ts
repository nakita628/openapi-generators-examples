import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901PutMetricPolicyHandler } from '../routes'

export const xAmzTargetMediaStore20170901PutMetricPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.PutMetricPolicy',
  postXAmzTargetMediaStore20170901PutMetricPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

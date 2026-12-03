import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceGetManagedScalingPolicyHandler } from '../routes'

export const xAmzTargetElasticMapReduceGetManagedScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy',
  postXAmzTargetElasticMapReduceGetManagedScalingPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

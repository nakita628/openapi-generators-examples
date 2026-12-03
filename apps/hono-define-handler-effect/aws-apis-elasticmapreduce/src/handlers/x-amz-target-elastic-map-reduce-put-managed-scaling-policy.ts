import { Hono } from 'hono'
import { postXAmzTargetElasticMapReducePutManagedScalingPolicyHandler } from '../routes'

export const xAmzTargetElasticMapReducePutManagedScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy',
  postXAmzTargetElasticMapReducePutManagedScalingPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

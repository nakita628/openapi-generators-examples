import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceRemoveAutoScalingPolicyHandler } from '../routes'

export const xAmzTargetElasticMapReduceRemoveAutoScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
  postXAmzTargetElasticMapReduceRemoveAutoScalingPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

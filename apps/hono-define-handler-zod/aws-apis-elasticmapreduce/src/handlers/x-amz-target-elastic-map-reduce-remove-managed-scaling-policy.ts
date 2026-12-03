import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceRemoveManagedScalingPolicyHandler } from '../routes'

export const xAmzTargetElasticMapReduceRemoveManagedScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy',
  postXAmzTargetElasticMapReduceRemoveManagedScalingPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

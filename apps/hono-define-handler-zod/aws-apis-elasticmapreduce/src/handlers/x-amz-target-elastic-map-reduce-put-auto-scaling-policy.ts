import { Hono } from 'hono'
import { postXAmzTargetElasticMapReducePutAutoScalingPolicyHandler } from '../routes'

export const xAmzTargetElasticMapReducePutAutoScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy',
  postXAmzTargetElasticMapReducePutAutoScalingPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

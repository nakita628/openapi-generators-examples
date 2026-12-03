import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceGetAutoTerminationPolicyHandler } from '../routes'

export const xAmzTargetElasticMapReduceGetAutoTerminationPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy',
  postXAmzTargetElasticMapReduceGetAutoTerminationPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

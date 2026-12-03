import { Hono } from 'hono'
import { postXAmzTargetElasticMapReducePutAutoTerminationPolicyHandler } from '../routes'

export const xAmzTargetElasticMapReducePutAutoTerminationPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy',
  postXAmzTargetElasticMapReducePutAutoTerminationPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

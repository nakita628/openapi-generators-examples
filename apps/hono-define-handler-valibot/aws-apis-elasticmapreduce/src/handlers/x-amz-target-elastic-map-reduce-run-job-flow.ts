import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceRunJobFlowHandler } from '../routes'

export const xAmzTargetElasticMapReduceRunJobFlowHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RunJobFlow',
  postXAmzTargetElasticMapReduceRunJobFlowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

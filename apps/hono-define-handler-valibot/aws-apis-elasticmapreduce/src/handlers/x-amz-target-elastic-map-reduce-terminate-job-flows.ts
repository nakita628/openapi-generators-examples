import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceTerminateJobFlowsHandler } from '../routes'

export const xAmzTargetElasticMapReduceTerminateJobFlowsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.TerminateJobFlows',
  postXAmzTargetElasticMapReduceTerminateJobFlowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

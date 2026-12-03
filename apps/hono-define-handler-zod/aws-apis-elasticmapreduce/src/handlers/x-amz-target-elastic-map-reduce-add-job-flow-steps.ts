import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceAddJobFlowStepsHandler } from '../routes'

export const xAmzTargetElasticMapReduceAddJobFlowStepsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps',
  postXAmzTargetElasticMapReduceAddJobFlowStepsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

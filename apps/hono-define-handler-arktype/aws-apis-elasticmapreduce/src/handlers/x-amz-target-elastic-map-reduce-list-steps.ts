import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListStepsHandler } from '../routes'

export const xAmzTargetElasticMapReduceListStepsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListSteps',
  postXAmzTargetElasticMapReduceListStepsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceCancelStepsHandler } from '../routes'

export const xAmzTargetElasticMapReduceCancelStepsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.CancelSteps',
  postXAmzTargetElasticMapReduceCancelStepsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceUpdateStudioHandler } from '../routes'

export const xAmzTargetElasticMapReduceUpdateStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.UpdateStudio',
  postXAmzTargetElasticMapReduceUpdateStudioHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

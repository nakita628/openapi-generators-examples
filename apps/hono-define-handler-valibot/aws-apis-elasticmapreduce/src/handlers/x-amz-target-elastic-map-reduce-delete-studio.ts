import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceDeleteStudioHandler } from '../routes'

export const xAmzTargetElasticMapReduceDeleteStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DeleteStudio',
  postXAmzTargetElasticMapReduceDeleteStudioHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

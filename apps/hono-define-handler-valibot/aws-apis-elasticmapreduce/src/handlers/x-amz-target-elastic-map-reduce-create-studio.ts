import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceCreateStudioHandler } from '../routes'

export const xAmzTargetElasticMapReduceCreateStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.CreateStudio',
  postXAmzTargetElasticMapReduceCreateStudioHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

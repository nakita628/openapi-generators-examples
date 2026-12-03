import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListInstancesHandler } from '../routes'

export const xAmzTargetElasticMapReduceListInstancesHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListInstances',
  postXAmzTargetElasticMapReduceListInstancesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

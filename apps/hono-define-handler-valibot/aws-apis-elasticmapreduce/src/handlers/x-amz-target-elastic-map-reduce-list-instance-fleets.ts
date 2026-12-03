import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListInstanceFleetsHandler } from '../routes'

export const xAmzTargetElasticMapReduceListInstanceFleetsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListInstanceFleets',
  postXAmzTargetElasticMapReduceListInstanceFleetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListInstanceGroupsHandler } from '../routes'

export const xAmzTargetElasticMapReduceListInstanceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
  postXAmzTargetElasticMapReduceListInstanceGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

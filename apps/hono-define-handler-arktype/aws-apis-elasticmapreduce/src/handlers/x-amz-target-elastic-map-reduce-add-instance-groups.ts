import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceAddInstanceGroupsHandler } from '../routes'

export const xAmzTargetElasticMapReduceAddInstanceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.AddInstanceGroups',
  postXAmzTargetElasticMapReduceAddInstanceGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

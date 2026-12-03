import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceModifyInstanceGroupsHandler } from '../routes'

export const xAmzTargetElasticMapReduceModifyInstanceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups',
  postXAmzTargetElasticMapReduceModifyInstanceGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

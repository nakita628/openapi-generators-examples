import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceSetVisibleToAllUsersHandler } from '../routes'

export const xAmzTargetElasticMapReduceSetVisibleToAllUsersHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers',
  postXAmzTargetElasticMapReduceSetVisibleToAllUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

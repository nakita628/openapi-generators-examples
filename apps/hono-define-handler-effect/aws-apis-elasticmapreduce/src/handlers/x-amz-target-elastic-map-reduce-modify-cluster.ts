import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceModifyClusterHandler } from '../routes'

export const xAmzTargetElasticMapReduceModifyClusterHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ModifyCluster',
  postXAmzTargetElasticMapReduceModifyClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListClustersHandler } from '../routes'

export const xAmzTargetElasticMapReduceListClustersHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListClusters',
  postXAmzTargetElasticMapReduceListClustersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceDescribeClusterHandler } from '../routes'

export const xAmzTargetElasticMapReduceDescribeClusterHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeCluster',
  postXAmzTargetElasticMapReduceDescribeClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

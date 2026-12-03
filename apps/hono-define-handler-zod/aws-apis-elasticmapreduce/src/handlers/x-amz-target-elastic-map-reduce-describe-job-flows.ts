import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceDescribeJobFlowsHandler } from '../routes'

export const xAmzTargetElasticMapReduceDescribeJobFlowsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeJobFlows',
  postXAmzTargetElasticMapReduceDescribeJobFlowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceDescribeStepHandler } from '../routes'

export const xAmzTargetElasticMapReduceDescribeStepHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeStep',
  postXAmzTargetElasticMapReduceDescribeStepHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

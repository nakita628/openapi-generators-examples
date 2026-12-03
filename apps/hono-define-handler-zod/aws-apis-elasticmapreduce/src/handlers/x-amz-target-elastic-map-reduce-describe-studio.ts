import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceDescribeStudioHandler } from '../routes'

export const xAmzTargetElasticMapReduceDescribeStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeStudio',
  postXAmzTargetElasticMapReduceDescribeStudioHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

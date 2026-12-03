import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceDescribeNotebookExecutionHandler } from '../routes'

export const xAmzTargetElasticMapReduceDescribeNotebookExecutionHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution',
  postXAmzTargetElasticMapReduceDescribeNotebookExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceStartNotebookExecutionHandler } from '../routes'

export const xAmzTargetElasticMapReduceStartNotebookExecutionHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.StartNotebookExecution',
  postXAmzTargetElasticMapReduceStartNotebookExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

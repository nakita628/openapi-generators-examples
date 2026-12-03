import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceStopNotebookExecutionHandler } from '../routes'

export const xAmzTargetElasticMapReduceStopNotebookExecutionHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.StopNotebookExecution',
  postXAmzTargetElasticMapReduceStopNotebookExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

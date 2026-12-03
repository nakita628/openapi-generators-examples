import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListNotebookExecutionsHandler } from '../routes'

export const xAmzTargetElasticMapReduceListNotebookExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions',
  postXAmzTargetElasticMapReduceListNotebookExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

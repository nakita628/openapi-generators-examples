import { Hono } from 'hono'
import { postXAmzTargetSageMakerListNotebookInstancesHandler } from '../routes'

export const xAmzTargetSageMakerListNotebookInstancesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListNotebookInstances',
  postXAmzTargetSageMakerListNotebookInstancesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

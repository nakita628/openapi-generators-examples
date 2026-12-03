import { Hono } from 'hono'
import { postXAmzTargetSageMakerListNotebookInstanceLifecycleConfigsHandler } from '../routes'

export const xAmzTargetSageMakerListNotebookInstanceLifecycleConfigsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs',
  postXAmzTargetSageMakerListNotebookInstanceLifecycleConfigsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

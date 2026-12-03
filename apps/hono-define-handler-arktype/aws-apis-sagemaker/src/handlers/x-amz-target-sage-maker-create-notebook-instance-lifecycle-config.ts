import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigHandler } from '../routes'

export const xAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateNotebookInstanceLifecycleConfig',
  postXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

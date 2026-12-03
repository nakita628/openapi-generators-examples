import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigHandler } from '../routes'

export const xAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
  postXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

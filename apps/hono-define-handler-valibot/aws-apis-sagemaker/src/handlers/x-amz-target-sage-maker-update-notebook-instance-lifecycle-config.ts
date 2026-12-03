import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigHandler } from '../routes'

export const xAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig',
  postXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

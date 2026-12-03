import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreatePresignedNotebookInstanceUrlHandler } from '../routes'

export const xAmzTargetSageMakerCreatePresignedNotebookInstanceUrlHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl',
  postXAmzTargetSageMakerCreatePresignedNotebookInstanceUrlHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

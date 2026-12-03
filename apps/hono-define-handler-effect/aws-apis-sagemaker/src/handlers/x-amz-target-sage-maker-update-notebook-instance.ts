import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateNotebookInstanceHandler } from '../routes'

export const xAmzTargetSageMakerUpdateNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateNotebookInstance',
  postXAmzTargetSageMakerUpdateNotebookInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

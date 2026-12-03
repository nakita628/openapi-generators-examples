import { Hono } from 'hono'
import { postXAmzTargetSageMakerStartNotebookInstanceHandler } from '../routes'

export const xAmzTargetSageMakerStartNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartNotebookInstance',
  postXAmzTargetSageMakerStartNotebookInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

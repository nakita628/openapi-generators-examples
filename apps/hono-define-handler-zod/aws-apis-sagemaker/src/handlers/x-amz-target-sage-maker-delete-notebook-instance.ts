import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteNotebookInstanceHandler } from '../routes'

export const xAmzTargetSageMakerDeleteNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteNotebookInstance',
  postXAmzTargetSageMakerDeleteNotebookInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

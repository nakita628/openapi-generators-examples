import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateNotebookInstanceHandler } from '../routes'

export const xAmzTargetSageMakerCreateNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateNotebookInstance',
  postXAmzTargetSageMakerCreateNotebookInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

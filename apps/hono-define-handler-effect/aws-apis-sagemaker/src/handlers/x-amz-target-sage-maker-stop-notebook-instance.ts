import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopNotebookInstanceHandler } from '../routes'

export const xAmzTargetSageMakerStopNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopNotebookInstance',
  postXAmzTargetSageMakerStopNotebookInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

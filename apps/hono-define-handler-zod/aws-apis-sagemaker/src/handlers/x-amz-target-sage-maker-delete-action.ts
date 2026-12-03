import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteActionHandler } from '../routes'

export const xAmzTargetSageMakerDeleteActionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteAction',
  postXAmzTargetSageMakerDeleteActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

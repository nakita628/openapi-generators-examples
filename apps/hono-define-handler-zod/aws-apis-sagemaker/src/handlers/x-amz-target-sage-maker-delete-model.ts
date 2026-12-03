import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteModelHandler } from '../routes'

export const xAmzTargetSageMakerDeleteModelHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModel',
  postXAmzTargetSageMakerDeleteModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

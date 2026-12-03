import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteSpaceHandler } from '../routes'

export const xAmzTargetSageMakerDeleteSpaceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteSpace',
  postXAmzTargetSageMakerDeleteSpaceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

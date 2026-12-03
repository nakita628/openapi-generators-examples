import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateCodeRepositoryHandler } from '../routes'

export const xAmzTargetSageMakerUpdateCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateCodeRepository',
  postXAmzTargetSageMakerUpdateCodeRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

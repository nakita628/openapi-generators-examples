import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteCodeRepositoryHandler } from '../routes'

export const xAmzTargetSageMakerDeleteCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteCodeRepository',
  postXAmzTargetSageMakerDeleteCodeRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

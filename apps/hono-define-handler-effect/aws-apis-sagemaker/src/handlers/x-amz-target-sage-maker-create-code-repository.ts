import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateCodeRepositoryHandler } from '../routes'

export const xAmzTargetSageMakerCreateCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateCodeRepository',
  postXAmzTargetSageMakerCreateCodeRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeCodeRepositoryHandler } from '../routes'

export const xAmzTargetSageMakerDescribeCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeCodeRepository',
  postXAmzTargetSageMakerDescribeCodeRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetSageMakerListCodeRepositoriesHandler } from '../routes'

export const xAmzTargetSageMakerListCodeRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListCodeRepositories',
  postXAmzTargetSageMakerListCodeRepositoriesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

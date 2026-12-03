import { Hono } from 'hono'
import { postXAmzTargetSageMakerListProjectsHandler } from '../routes'

export const xAmzTargetSageMakerListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListProjects',
  postXAmzTargetSageMakerListProjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetSageMakerListWorkteamsHandler } from '../routes'

export const xAmzTargetSageMakerListWorkteamsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListWorkteams',
  postXAmzTargetSageMakerListWorkteamsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

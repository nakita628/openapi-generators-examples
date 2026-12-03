import { Hono } from 'hono'
import { postXAmzTargetSageMakerListSubscribedWorkteamsHandler } from '../routes'

export const xAmzTargetSageMakerListSubscribedWorkteamsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListSubscribedWorkteams',
  postXAmzTargetSageMakerListSubscribedWorkteamsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

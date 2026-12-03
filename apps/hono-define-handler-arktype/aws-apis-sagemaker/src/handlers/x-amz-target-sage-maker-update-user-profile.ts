import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateUserProfileHandler } from '../routes'

export const xAmzTargetSageMakerUpdateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateUserProfile',
  postXAmzTargetSageMakerUpdateUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

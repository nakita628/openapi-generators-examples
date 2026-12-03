import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteUserProfileHandler } from '../routes'

export const xAmzTargetSageMakerDeleteUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteUserProfile',
  postXAmzTargetSageMakerDeleteUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

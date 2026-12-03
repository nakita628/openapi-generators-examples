import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateUserProfileHandler } from '../routes'

export const xAmzTargetSageMakerCreateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateUserProfile',
  postXAmzTargetSageMakerCreateUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

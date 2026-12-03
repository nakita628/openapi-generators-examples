import { Hono } from 'hono'
import { postXAmzTargetGameLiftRequestUploadCredentialsHandler } from '../routes'

export const xAmzTargetGameLiftRequestUploadCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.RequestUploadCredentials',
  postXAmzTargetGameLiftRequestUploadCredentialsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

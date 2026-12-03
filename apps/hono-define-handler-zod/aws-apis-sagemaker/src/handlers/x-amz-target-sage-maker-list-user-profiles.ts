import { Hono } from 'hono'
import { postXAmzTargetSageMakerListUserProfilesHandler } from '../routes'

export const xAmzTargetSageMakerListUserProfilesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListUserProfiles',
  postXAmzTargetSageMakerListUserProfilesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

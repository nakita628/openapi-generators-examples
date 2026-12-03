import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419ListUserProfilesHandler } from '../routes'

export const xAmzTargetCodeStar20170419ListUserProfilesHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListUserProfiles',
  postXAmzTargetCodeStar20170419ListUserProfilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

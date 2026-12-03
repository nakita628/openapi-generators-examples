import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419DeleteUserProfileHandler } from '../routes'

export const xAmzTargetCodeStar20170419DeleteUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DeleteUserProfile',
  postXAmzTargetCodeStar20170419DeleteUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

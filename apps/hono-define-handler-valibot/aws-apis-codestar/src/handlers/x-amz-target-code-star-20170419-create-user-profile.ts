import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419CreateUserProfileHandler } from '../routes'

export const xAmzTargetCodeStar20170419CreateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.CreateUserProfile',
  postXAmzTargetCodeStar20170419CreateUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

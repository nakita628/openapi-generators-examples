import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419UpdateUserProfileHandler } from '../routes'

export const xAmzTargetCodeStar20170419UpdateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.UpdateUserProfile',
  postXAmzTargetCodeStar20170419UpdateUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

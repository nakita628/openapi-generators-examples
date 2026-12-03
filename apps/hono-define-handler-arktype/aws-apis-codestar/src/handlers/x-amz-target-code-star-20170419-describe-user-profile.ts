import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419DescribeUserProfileHandler } from '../routes'

export const xAmzTargetCodeStar20170419DescribeUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DescribeUserProfile',
  postXAmzTargetCodeStar20170419DescribeUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

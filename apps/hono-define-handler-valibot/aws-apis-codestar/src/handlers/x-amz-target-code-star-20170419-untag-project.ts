import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419UntagProjectHandler } from '../routes'

export const xAmzTargetCodeStar20170419UntagProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.UntagProject',
  postXAmzTargetCodeStar20170419UntagProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

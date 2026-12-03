import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419ListTagsForProjectHandler } from '../routes'

export const xAmzTargetCodeStar20170419ListTagsForProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListTagsForProject',
  postXAmzTargetCodeStar20170419ListTagsForProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

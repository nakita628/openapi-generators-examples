import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419ListResourcesHandler } from '../routes'

export const xAmzTargetCodeStar20170419ListResourcesHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListResources',
  postXAmzTargetCodeStar20170419ListResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

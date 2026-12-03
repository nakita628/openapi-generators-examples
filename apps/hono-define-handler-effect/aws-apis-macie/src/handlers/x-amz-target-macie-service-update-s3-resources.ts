import { Hono } from 'hono'
import { postXAmzTargetMacieServiceUpdateS3ResourcesHandler } from '../routes'

export const xAmzTargetMacieServiceUpdateS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.UpdateS3Resources',
  postXAmzTargetMacieServiceUpdateS3ResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

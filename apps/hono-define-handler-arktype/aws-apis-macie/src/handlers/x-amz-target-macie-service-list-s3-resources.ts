import { Hono } from 'hono'
import { postXAmzTargetMacieServiceListS3ResourcesHandler } from '../routes'

export const xAmzTargetMacieServiceListS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.ListS3Resources',
  postXAmzTargetMacieServiceListS3ResourcesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

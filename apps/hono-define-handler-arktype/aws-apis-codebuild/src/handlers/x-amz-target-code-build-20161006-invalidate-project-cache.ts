import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006InvalidateProjectCacheHandler } from '../routes'

export const xAmzTargetCodeBuild20161006InvalidateProjectCacheHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.InvalidateProjectCache',
  postXAmzTargetCodeBuild20161006InvalidateProjectCacheHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

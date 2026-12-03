import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006RetryBuildHandler } from '../routes'

export const xAmzTargetCodeBuild20161006RetryBuildHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.RetryBuild',
  postXAmzTargetCodeBuild20161006RetryBuildHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

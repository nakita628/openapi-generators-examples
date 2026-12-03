import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006BatchGetBuildsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006BatchGetBuildsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetBuilds',
  postXAmzTargetCodeBuild20161006BatchGetBuildsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

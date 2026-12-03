import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006BatchDeleteBuildsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006BatchDeleteBuildsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchDeleteBuilds',
  postXAmzTargetCodeBuild20161006BatchDeleteBuildsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

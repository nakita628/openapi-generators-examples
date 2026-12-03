import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006StartBuildHandler } from '../routes'

export const xAmzTargetCodeBuild20161006StartBuildHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.StartBuild',
  postXAmzTargetCodeBuild20161006StartBuildHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

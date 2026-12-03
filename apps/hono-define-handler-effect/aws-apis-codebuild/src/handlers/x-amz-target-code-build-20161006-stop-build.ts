import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006StopBuildHandler } from '../routes'

export const xAmzTargetCodeBuild20161006StopBuildHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.StopBuild',
  postXAmzTargetCodeBuild20161006StopBuildHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

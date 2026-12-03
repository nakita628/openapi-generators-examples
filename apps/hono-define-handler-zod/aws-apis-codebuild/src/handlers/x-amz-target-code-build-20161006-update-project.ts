import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006UpdateProjectHandler } from '../routes'

export const xAmzTargetCodeBuild20161006UpdateProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.UpdateProject',
  postXAmzTargetCodeBuild20161006UpdateProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

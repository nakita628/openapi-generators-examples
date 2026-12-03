import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006UpdateProjectVisibilityHandler } from '../routes'

export const xAmzTargetCodeBuild20161006UpdateProjectVisibilityHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.UpdateProjectVisibility',
  postXAmzTargetCodeBuild20161006UpdateProjectVisibilityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

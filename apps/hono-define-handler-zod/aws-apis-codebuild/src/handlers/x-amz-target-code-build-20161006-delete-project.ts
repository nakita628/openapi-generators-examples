import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006DeleteProjectHandler } from '../routes'

export const xAmzTargetCodeBuild20161006DeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteProject',
  postXAmzTargetCodeBuild20161006DeleteProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

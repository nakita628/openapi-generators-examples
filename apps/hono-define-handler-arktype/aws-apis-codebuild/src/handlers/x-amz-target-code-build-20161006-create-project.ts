import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006CreateProjectHandler } from '../routes'

export const xAmzTargetCodeBuild20161006CreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.CreateProject',
  postXAmzTargetCodeBuild20161006CreateProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

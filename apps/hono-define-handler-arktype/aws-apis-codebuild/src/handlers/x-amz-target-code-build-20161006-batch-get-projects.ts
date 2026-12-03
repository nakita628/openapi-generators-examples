import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006BatchGetProjectsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006BatchGetProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetProjects',
  postXAmzTargetCodeBuild20161006BatchGetProjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

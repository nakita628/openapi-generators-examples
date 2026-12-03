import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListProjectsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListProjects',
  postXAmzTargetCodeBuild20161006ListProjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

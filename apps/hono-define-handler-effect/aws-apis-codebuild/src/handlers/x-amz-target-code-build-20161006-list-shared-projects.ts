import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListSharedProjectsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListSharedProjectsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListSharedProjects',
  postXAmzTargetCodeBuild20161006ListSharedProjectsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

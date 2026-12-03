import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListBuildsForProjectHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListBuildsForProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListBuildsForProject',
  postXAmzTargetCodeBuild20161006ListBuildsForProjectHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

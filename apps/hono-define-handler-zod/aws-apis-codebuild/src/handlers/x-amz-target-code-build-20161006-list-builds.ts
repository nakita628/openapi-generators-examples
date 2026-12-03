import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListBuildsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListBuildsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListBuilds',
  postXAmzTargetCodeBuild20161006ListBuildsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

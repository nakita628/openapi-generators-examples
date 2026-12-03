import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListBuildBatchesForProjectHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListBuildBatchesForProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatchesForProject',
  postXAmzTargetCodeBuild20161006ListBuildBatchesForProjectHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

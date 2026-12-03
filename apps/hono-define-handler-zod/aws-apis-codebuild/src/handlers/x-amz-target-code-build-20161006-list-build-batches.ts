import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListBuildBatchesHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListBuildBatchesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatches',
  postXAmzTargetCodeBuild20161006ListBuildBatchesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

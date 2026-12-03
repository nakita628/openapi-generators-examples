import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006DeleteBuildBatchHandler } from '../routes'

export const xAmzTargetCodeBuild20161006DeleteBuildBatchHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteBuildBatch',
  postXAmzTargetCodeBuild20161006DeleteBuildBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

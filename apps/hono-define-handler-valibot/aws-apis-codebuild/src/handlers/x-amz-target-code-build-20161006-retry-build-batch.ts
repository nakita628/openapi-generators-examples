import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006RetryBuildBatchHandler } from '../routes'

export const xAmzTargetCodeBuild20161006RetryBuildBatchHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.RetryBuildBatch',
  postXAmzTargetCodeBuild20161006RetryBuildBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006StartBuildBatchHandler } from '../routes'

export const xAmzTargetCodeBuild20161006StartBuildBatchHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.StartBuildBatch',
  postXAmzTargetCodeBuild20161006StartBuildBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

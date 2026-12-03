import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006StopBuildBatchHandler } from '../routes'

export const xAmzTargetCodeBuild20161006StopBuildBatchHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.StopBuildBatch',
  postXAmzTargetCodeBuild20161006StopBuildBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

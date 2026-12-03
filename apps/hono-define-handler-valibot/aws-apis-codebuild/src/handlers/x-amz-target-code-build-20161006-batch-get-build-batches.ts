import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006BatchGetBuildBatchesHandler } from '../routes'

export const xAmzTargetCodeBuild20161006BatchGetBuildBatchesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetBuildBatches',
  postXAmzTargetCodeBuild20161006BatchGetBuildBatchesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

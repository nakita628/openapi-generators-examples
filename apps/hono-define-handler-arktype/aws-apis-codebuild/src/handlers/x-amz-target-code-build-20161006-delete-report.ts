import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006DeleteReportHandler } from '../routes'

export const xAmzTargetCodeBuild20161006DeleteReportHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteReport',
  postXAmzTargetCodeBuild20161006DeleteReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

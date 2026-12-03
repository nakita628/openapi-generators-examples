import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006DeleteReportGroupHandler } from '../routes'

export const xAmzTargetCodeBuild20161006DeleteReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteReportGroup',
  postXAmzTargetCodeBuild20161006DeleteReportGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

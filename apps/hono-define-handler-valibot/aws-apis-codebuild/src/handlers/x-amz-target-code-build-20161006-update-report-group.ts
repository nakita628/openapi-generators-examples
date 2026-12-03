import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006UpdateReportGroupHandler } from '../routes'

export const xAmzTargetCodeBuild20161006UpdateReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.UpdateReportGroup',
  postXAmzTargetCodeBuild20161006UpdateReportGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

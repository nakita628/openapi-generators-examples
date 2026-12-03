import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006GetReportGroupTrendHandler } from '../routes'

export const xAmzTargetCodeBuild20161006GetReportGroupTrendHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.GetReportGroupTrend',
  postXAmzTargetCodeBuild20161006GetReportGroupTrendHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

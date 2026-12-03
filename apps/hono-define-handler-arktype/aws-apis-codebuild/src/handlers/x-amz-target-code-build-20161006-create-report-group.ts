import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006CreateReportGroupHandler } from '../routes'

export const xAmzTargetCodeBuild20161006CreateReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.CreateReportGroup',
  postXAmzTargetCodeBuild20161006CreateReportGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

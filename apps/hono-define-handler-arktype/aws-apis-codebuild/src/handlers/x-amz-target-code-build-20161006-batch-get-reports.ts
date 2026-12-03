import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006BatchGetReportsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006BatchGetReportsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetReports',
  postXAmzTargetCodeBuild20161006BatchGetReportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

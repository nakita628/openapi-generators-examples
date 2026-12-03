import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListReportsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListReportsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListReports',
  postXAmzTargetCodeBuild20161006ListReportsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

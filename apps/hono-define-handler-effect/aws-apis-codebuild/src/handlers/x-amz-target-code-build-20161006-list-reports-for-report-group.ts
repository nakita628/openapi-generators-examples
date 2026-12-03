import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListReportsForReportGroupHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListReportsForReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListReportsForReportGroup',
  postXAmzTargetCodeBuild20161006ListReportsForReportGroupHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

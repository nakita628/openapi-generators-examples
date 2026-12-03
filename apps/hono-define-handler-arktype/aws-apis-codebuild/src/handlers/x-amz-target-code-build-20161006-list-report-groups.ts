import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListReportGroupsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListReportGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListReportGroups',
  postXAmzTargetCodeBuild20161006ListReportGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

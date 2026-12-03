import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006BatchGetReportGroupsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006BatchGetReportGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetReportGroups',
  postXAmzTargetCodeBuild20161006BatchGetReportGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

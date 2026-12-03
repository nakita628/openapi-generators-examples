import { Hono } from 'hono'
import { postXAmzTargetCodeBuild20161006ListSharedReportGroupsHandler } from '../routes'

export const xAmzTargetCodeBuild20161006ListSharedReportGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListSharedReportGroups',
  postXAmzTargetCodeBuild20161006ListSharedReportGroupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

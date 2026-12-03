import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdateDefaultBranchHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdateDefaultBranchHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch',
  postXAmzTargetCodeCommit20150413UpdateDefaultBranchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetBranchHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetBranchHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetBranch',
  postXAmzTargetCodeCommit20150413GetBranchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

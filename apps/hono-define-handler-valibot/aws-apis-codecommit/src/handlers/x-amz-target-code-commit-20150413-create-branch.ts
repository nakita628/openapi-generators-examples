import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413CreateBranchHandler } from '../routes'

export const xAmzTargetCodeCommit20150413CreateBranchHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateBranch',
  postXAmzTargetCodeCommit20150413CreateBranchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

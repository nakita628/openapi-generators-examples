import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413DeleteBranchHandler } from '../routes'

export const xAmzTargetCodeCommit20150413DeleteBranchHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeleteBranch',
  postXAmzTargetCodeCommit20150413DeleteBranchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

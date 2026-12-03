import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413ListBranchesHandler } from '../routes'

export const xAmzTargetCodeCommit20150413ListBranchesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListBranches',
  postXAmzTargetCodeCommit20150413ListBranchesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

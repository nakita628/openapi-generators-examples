import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetMergeCommitHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetMergeCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetMergeCommit',
  postXAmzTargetCodeCommit20150413GetMergeCommitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

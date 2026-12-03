import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitHandler } from '../routes'

export const xAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit',
  postXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

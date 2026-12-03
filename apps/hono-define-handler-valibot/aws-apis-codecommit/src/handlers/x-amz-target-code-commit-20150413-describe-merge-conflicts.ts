import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413DescribeMergeConflictsHandler } from '../routes'

export const xAmzTargetCodeCommit20150413DescribeMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
  postXAmzTargetCodeCommit20150413DescribeMergeConflictsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

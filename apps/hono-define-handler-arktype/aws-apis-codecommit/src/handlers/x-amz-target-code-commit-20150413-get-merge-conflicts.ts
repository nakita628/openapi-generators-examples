import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetMergeConflictsHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
  postXAmzTargetCodeCommit20150413GetMergeConflictsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

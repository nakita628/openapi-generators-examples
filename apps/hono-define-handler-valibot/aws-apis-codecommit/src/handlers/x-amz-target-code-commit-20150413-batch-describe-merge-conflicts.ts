import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413BatchDescribeMergeConflictsHandler } from '../routes'

export const xAmzTargetCodeCommit20150413BatchDescribeMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts',
  postXAmzTargetCodeCommit20150413BatchDescribeMergeConflictsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

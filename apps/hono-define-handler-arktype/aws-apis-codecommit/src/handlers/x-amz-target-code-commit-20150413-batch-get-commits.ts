import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413BatchGetCommitsHandler } from '../routes'

export const xAmzTargetCodeCommit20150413BatchGetCommitsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.BatchGetCommits',
  postXAmzTargetCodeCommit20150413BatchGetCommitsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

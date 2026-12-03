import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetCommitHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetCommit',
  postXAmzTargetCodeCommit20150413GetCommitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

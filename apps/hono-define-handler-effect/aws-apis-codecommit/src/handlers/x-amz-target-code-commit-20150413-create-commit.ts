import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413CreateCommitHandler } from '../routes'

export const xAmzTargetCodeCommit20150413CreateCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateCommit',
  postXAmzTargetCodeCommit20150413CreateCommitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

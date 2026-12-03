import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413PutRepositoryTriggersHandler } from '../routes'

export const xAmzTargetCodeCommit20150413PutRepositoryTriggersHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers',
  postXAmzTargetCodeCommit20150413PutRepositoryTriggersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

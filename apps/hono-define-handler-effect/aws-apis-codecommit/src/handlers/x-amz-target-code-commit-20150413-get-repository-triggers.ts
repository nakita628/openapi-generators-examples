import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetRepositoryTriggersHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetRepositoryTriggersHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers',
  postXAmzTargetCodeCommit20150413GetRepositoryTriggersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

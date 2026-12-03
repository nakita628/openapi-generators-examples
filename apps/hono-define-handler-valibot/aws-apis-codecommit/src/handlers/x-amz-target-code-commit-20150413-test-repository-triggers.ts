import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413TestRepositoryTriggersHandler } from '../routes'

export const xAmzTargetCodeCommit20150413TestRepositoryTriggersHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers',
  postXAmzTargetCodeCommit20150413TestRepositoryTriggersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

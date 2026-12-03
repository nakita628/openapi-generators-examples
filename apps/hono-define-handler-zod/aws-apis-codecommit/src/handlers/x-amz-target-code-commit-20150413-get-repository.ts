import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetRepositoryHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetRepository',
  postXAmzTargetCodeCommit20150413GetRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413CreateRepositoryHandler } from '../routes'

export const xAmzTargetCodeCommit20150413CreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateRepository',
  postXAmzTargetCodeCommit20150413CreateRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413DeleteRepositoryHandler } from '../routes'

export const xAmzTargetCodeCommit20150413DeleteRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeleteRepository',
  postXAmzTargetCodeCommit20150413DeleteRepositoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

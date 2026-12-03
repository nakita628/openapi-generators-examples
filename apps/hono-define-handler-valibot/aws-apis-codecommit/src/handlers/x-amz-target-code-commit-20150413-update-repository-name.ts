import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdateRepositoryNameHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdateRepositoryNameHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName',
  postXAmzTargetCodeCommit20150413UpdateRepositoryNameHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413BatchGetRepositoriesHandler } from '../routes'

export const xAmzTargetCodeCommit20150413BatchGetRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories',
  postXAmzTargetCodeCommit20150413BatchGetRepositoriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

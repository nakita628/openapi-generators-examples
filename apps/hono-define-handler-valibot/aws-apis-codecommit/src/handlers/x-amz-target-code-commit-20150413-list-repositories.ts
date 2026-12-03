import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413ListRepositoriesHandler } from '../routes'

export const xAmzTargetCodeCommit20150413ListRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListRepositories',
  postXAmzTargetCodeCommit20150413ListRepositoriesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

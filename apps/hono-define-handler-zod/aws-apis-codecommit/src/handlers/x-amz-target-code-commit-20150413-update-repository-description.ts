import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdateRepositoryDescriptionHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdateRepositoryDescriptionHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription',
  postXAmzTargetCodeCommit20150413UpdateRepositoryDescriptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

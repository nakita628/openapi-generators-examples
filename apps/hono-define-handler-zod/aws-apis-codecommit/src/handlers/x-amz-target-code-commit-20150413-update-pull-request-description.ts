import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdatePullRequestDescriptionHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdatePullRequestDescriptionHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription',
  postXAmzTargetCodeCommit20150413UpdatePullRequestDescriptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413MergePullRequestBySquashHandler } from '../routes'

export const xAmzTargetCodeCommit20150413MergePullRequestBySquashHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash',
  postXAmzTargetCodeCommit20150413MergePullRequestBySquashHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

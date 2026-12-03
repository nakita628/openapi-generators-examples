import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413MergePullRequestByFastForwardHandler } from '../routes'

export const xAmzTargetCodeCommit20150413MergePullRequestByFastForwardHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward',
  postXAmzTargetCodeCommit20150413MergePullRequestByFastForwardHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

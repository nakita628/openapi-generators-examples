import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413MergePullRequestByThreeWayHandler } from '../routes'

export const xAmzTargetCodeCommit20150413MergePullRequestByThreeWayHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay',
  postXAmzTargetCodeCommit20150413MergePullRequestByThreeWayHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

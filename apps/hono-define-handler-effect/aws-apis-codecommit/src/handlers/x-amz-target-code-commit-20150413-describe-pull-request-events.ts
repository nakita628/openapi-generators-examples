import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413DescribePullRequestEventsHandler } from '../routes'

export const xAmzTargetCodeCommit20150413DescribePullRequestEventsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents',
  postXAmzTargetCodeCommit20150413DescribePullRequestEventsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

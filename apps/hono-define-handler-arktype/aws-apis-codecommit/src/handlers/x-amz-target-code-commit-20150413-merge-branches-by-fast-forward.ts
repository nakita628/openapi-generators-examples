import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413MergeBranchesByFastForwardHandler } from '../routes'

export const xAmzTargetCodeCommit20150413MergeBranchesByFastForwardHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward',
  postXAmzTargetCodeCommit20150413MergeBranchesByFastForwardHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

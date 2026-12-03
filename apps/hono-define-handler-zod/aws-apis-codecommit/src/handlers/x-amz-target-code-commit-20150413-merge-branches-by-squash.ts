import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413MergeBranchesBySquashHandler } from '../routes'

export const xAmzTargetCodeCommit20150413MergeBranchesBySquashHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash',
  postXAmzTargetCodeCommit20150413MergeBranchesBySquashHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

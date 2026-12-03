import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413MergeBranchesByThreeWayHandler } from '../routes'

export const xAmzTargetCodeCommit20150413MergeBranchesByThreeWayHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay',
  postXAmzTargetCodeCommit20150413MergeBranchesByThreeWayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

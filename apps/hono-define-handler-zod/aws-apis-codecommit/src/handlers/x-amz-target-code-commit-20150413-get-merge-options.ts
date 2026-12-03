import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetMergeOptionsHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetMergeOptionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetMergeOptions',
  postXAmzTargetCodeCommit20150413GetMergeOptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

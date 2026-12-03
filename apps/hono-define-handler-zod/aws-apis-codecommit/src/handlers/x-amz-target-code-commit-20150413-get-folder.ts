import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetFolderHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetFolderHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetFolder',
  postXAmzTargetCodeCommit20150413GetFolderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

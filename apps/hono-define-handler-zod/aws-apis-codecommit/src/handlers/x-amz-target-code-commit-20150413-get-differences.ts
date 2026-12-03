import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetDifferencesHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetDifferencesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetDifferences',
  postXAmzTargetCodeCommit20150413GetDifferencesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

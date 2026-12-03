import { Hono } from 'hono'
import { postXAmzTargetTranscribeListCallAnalyticsCategoriesHandler } from '../routes'

export const xAmzTargetTranscribeListCallAnalyticsCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListCallAnalyticsCategories',
  postXAmzTargetTranscribeListCallAnalyticsCategoriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

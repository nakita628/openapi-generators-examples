import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaCreatePresignedNotebookUrlHandler } from '../routes'

export const xAmzTargetAmazonAthenaCreatePresignedNotebookUrlHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl',
  postXAmzTargetAmazonAthenaCreatePresignedNotebookUrlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

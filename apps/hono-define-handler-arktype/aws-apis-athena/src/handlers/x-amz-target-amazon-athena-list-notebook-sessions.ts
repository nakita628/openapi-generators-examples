import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListNotebookSessionsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListNotebookSessionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListNotebookSessions',
  postXAmzTargetAmazonAthenaListNotebookSessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

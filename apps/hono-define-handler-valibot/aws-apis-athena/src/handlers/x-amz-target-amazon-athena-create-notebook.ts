import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaCreateNotebookHandler } from '../routes'

export const xAmzTargetAmazonAthenaCreateNotebookHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreateNotebook',
  postXAmzTargetAmazonAthenaCreateNotebookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

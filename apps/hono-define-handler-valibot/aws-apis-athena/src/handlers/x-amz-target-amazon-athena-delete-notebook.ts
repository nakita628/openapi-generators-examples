import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaDeleteNotebookHandler } from '../routes'

export const xAmzTargetAmazonAthenaDeleteNotebookHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteNotebook',
  postXAmzTargetAmazonAthenaDeleteNotebookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

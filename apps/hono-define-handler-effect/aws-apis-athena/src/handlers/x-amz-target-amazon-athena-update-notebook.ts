import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaUpdateNotebookHandler } from '../routes'

export const xAmzTargetAmazonAthenaUpdateNotebookHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateNotebook',
  postXAmzTargetAmazonAthenaUpdateNotebookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

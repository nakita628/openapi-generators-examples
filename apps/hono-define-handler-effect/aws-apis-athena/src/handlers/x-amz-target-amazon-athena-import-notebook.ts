import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaImportNotebookHandler } from '../routes'

export const xAmzTargetAmazonAthenaImportNotebookHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ImportNotebook',
  postXAmzTargetAmazonAthenaImportNotebookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

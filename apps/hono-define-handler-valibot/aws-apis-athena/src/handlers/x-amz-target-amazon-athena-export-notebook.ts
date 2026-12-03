import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaExportNotebookHandler } from '../routes'

export const xAmzTargetAmazonAthenaExportNotebookHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ExportNotebook',
  postXAmzTargetAmazonAthenaExportNotebookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

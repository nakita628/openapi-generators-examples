import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListNotebookMetadataHandler } from '../routes'

export const xAmzTargetAmazonAthenaListNotebookMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListNotebookMetadata',
  postXAmzTargetAmazonAthenaListNotebookMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

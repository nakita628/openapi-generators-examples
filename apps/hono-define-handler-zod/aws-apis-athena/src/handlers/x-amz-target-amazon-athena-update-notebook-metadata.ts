import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaUpdateNotebookMetadataHandler } from '../routes'

export const xAmzTargetAmazonAthenaUpdateNotebookMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata',
  postXAmzTargetAmazonAthenaUpdateNotebookMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

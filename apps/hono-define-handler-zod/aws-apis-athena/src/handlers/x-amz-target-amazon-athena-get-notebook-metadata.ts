import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetNotebookMetadataHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetNotebookMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetNotebookMetadata',
  postXAmzTargetAmazonAthenaGetNotebookMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

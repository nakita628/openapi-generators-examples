import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetTableMetadataHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetTableMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetTableMetadata',
  postXAmzTargetAmazonAthenaGetTableMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

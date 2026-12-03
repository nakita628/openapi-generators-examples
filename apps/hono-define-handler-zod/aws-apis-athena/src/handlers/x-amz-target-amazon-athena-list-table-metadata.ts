import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListTableMetadataHandler } from '../routes'

export const xAmzTargetAmazonAthenaListTableMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListTableMetadata',
  postXAmzTargetAmazonAthenaListTableMetadataHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

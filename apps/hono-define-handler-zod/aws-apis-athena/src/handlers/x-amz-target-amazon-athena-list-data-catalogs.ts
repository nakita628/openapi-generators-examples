import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListDataCatalogsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListDataCatalogsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListDataCatalogs',
  postXAmzTargetAmazonAthenaListDataCatalogsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

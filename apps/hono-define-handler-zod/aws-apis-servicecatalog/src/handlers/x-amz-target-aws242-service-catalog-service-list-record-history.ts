import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListRecordHistoryHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListRecordHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory',
  postXAmzTargetAWS242ServiceCatalogServiceListRecordHistoryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeRecordHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeRecordHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord',
  postXAmzTargetAWS242ServiceCatalogServiceDescribeRecordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

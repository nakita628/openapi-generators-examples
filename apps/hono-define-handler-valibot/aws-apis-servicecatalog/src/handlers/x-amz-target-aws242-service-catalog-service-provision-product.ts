import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceProvisionProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceProvisionProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct',
  postXAmzTargetAWS242ServiceCatalogServiceProvisionProductHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

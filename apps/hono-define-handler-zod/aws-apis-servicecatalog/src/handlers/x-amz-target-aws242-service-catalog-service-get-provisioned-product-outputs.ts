import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceGetProvisionedProductOutputsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
    postXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )

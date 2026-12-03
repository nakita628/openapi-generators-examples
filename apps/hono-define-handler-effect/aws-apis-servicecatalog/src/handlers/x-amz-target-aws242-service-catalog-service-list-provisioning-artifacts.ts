import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListProvisioningArtifactsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts',
    postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

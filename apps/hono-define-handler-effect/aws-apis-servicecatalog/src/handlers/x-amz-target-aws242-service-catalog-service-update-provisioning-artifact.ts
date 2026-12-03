import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceUpdateProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact',
    postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

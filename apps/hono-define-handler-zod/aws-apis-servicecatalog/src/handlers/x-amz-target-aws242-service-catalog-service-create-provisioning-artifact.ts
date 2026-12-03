import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceCreateProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact',
    postXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

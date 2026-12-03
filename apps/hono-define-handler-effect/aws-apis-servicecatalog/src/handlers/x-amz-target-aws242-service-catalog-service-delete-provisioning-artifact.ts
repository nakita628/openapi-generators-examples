import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDeleteProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact',
    postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

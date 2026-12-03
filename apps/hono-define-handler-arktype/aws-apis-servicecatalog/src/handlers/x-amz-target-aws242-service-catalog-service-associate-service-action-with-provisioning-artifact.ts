import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
    postXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

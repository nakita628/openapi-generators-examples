import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
    postXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

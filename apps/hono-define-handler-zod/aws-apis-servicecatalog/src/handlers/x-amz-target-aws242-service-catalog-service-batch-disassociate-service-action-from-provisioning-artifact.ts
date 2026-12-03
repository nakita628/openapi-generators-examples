import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
    postXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

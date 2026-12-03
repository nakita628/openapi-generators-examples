import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

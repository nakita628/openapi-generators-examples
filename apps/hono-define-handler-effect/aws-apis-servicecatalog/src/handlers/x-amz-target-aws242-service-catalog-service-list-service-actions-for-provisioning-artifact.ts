import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListServiceActionsForProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
    postXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )

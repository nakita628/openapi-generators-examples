import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListProvisioningArtifactsForServiceActionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction',
    postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )

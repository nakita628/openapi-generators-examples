import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProvisioningArtifactHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact',
    postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceEnableAwsOrganizationsAccessHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess',
    postXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

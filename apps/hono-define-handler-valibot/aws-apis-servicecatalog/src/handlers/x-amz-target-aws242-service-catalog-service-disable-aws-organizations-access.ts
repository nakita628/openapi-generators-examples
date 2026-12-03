import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDisableAwsOrganizationsAccessHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
    postXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

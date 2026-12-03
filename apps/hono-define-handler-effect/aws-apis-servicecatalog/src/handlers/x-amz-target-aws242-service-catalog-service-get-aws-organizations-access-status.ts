import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceGetAwsOrganizationsAccessStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
    postXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
